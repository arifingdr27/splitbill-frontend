import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  uploadReceipt,
  setOriginalImageUrl,
  setOriginalImageUrls,
} from './receiptSlice';
import { loadQuota, logout } from '../auth/authSlice';
import GoogleLoginButton from '../auth/GoogleLoginButton';
import LoginRequiredButton from '../../components/LoginRequiredButton';
import LanguageToggle from '../../components/LanguageToggle';
import { getToken } from '../../api/client';
import {
  EXTRACT_MAX_IMAGES,
  isAllowedReceiptFile,
  normalizeReceiptFile,
  MAX_IMAGE_BYTES,
  validateReceiptImages,
} from '../../api/receiptApi';
import { dataURLtoBlob } from '../../lib/receiptEdit';
import { getUiLabels } from '../../lib/pdfLabels';

function ReceiptUpload() {
  const [selectedImages, setSelectedImages] = useState([]);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [isAddingMore, setIsAddingMore] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { receiptData, loading, error } = useSelector((state) => state.receipt);
  const { token, user, quota, error: authError } = useSelector((state) => state.auth);
  const uiLanguage = useSelector((state) => state.ui.language);
  const t = getUiLabels(uiLanguage);
  const isLoggedIn = Boolean(token || getToken());
  const canAddMore = selectedImages.length < EXTRACT_MAX_IMAGES;
  const showCaptureActions =
    selectedImages.length === 0 || isAddingMore || isCameraActive;

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(loadQuota());
    }
  }, [dispatch, isLoggedIn]);

  useEffect(() => {
    if (error) {
      showCustomModal(error);
    }
  }, [error]);

  useEffect(() => {
    if (authError) {
      showCustomModal(authError);
    }
  }, [authError]);

  useEffect(() => {
    if (receiptData) {
      dispatch(loadQuota());
      navigate('/details');
    }
  }, [receiptData, navigate, dispatch]);

  const syncOriginalPreview = (images) => {
    dispatch(setOriginalImageUrls(images.map((img) => img.preview).filter(Boolean)));
  };

  const showCustomModal = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const closeCustomModal = () => {
    setShowModal(false);
    setModalMessage('');
  };

  const handleChooseFromGallery = () => {
    if (!canAddMore) {
      showCustomModal(t.maxPhotosReached);
      return;
    }
    fileInputRef.current.click();
  };

  const appendImage = (preview, file) => {
    if (selectedImages.length >= EXTRACT_MAX_IMAGES) {
      showCustomModal(t.maxPhotosReached);
      return;
    }
    const next = [...selectedImages, file ? { preview, file } : { preview }];
    setSelectedImages(next);
    setPreviewIndex(next.length - 1);
    syncOriginalPreview(next);
    setIsAddingMore(false);
  };

  const handleSubmit = async () => {
    if (!isLoggedIn) {
      showCustomModal(t.loginFirst);
      return;
    }
    if (!selectedImages.length) {
      showCustomModal(t.selectImageFirst);
      return;
    }

    const blobs = selectedImages.map((img) => img.file || dataURLtoBlob(img.preview));
    const validation = validateReceiptImages(blobs);
    if (!validation.ok) {
      if (validation.code === 'tooMany') {
        showCustomModal(t.maxPhotosReached);
      } else if (validation.code === 'badType') {
        showCustomModal(t.invalidImageType);
      } else if (validation.code === 'tooLarge') {
        showCustomModal(t.imageTooLarge((validation.index ?? 0) + 1));
      } else {
        showCustomModal(t.selectImageFirst);
      }
      return;
    }

    try {
      await dispatch(uploadReceipt(blobs)).unwrap();
    } catch {
      // Error sudah ditangani lewat state.error + modal
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!canAddMore) {
      showCustomModal(t.maxPhotosReached);
      return;
    }
    const receiptFile = normalizeReceiptFile(file);
    if (!isAllowedReceiptFile(receiptFile)) {
      showCustomModal(t.invalidImageType);
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      showCustomModal(t.imageTooLarge(selectedImages.length + 1));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      appendImage(reader.result, receiptFile);
    };
    reader.readAsDataURL(file);
  };

  const startCamera = async () => {
    if (!canAddMore) {
      showCustomModal(t.maxPhotosReached);
      return;
    }
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { exact: 'environment' },
        },
      });
      setStream(mediaStream);
      setIsCameraActive(true);
    } catch (err) {
      if (err.name === 'NotFoundError' || err.name === 'OverconstrainedError') {
        showCustomModal(t.cameraBackFailed);
        try {
          const mediaStreamFront = await navigator.mediaDevices.getUserMedia({
            video: true,
          });
          setStream(mediaStreamFront);
          setIsCameraActive(true);
        } catch {
          showCustomModal(t.cameraFailed);
        }
      } else {
        showCustomModal(t.cameraFailed);
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const currentStream = videoRef.current.srcObject;
      currentStream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setStream(null);
  };

  const handleTakePhoto = () => {
    if (!canAddMore) {
      showCustomModal(t.maxPhotosReached);
      stopCamera();
      return;
    }
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageURL = canvas.toDataURL('image/png');
      const blob = dataURLtoBlob(imageURL);
      if (blob.size > MAX_IMAGE_BYTES) {
        showCustomModal(t.imageTooLarge(selectedImages.length + 1));
        stopCamera();
        setIsAddingMore(false);
        return;
      }
      appendImage(imageURL);
      stopCamera();
    }
  };

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  const handleResetSelectedImages = () => {
    stopCamera();
    setSelectedImages([]);
    setPreviewIndex(0);
    setIsAddingMore(false);
    dispatch(setOriginalImageUrl(null));
  };

  const handleRemoveImage = (index) => {
    const next = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(next);
    syncOriginalPreview(next);
    setPreviewIndex((prev) => {
      if (next.length === 0) return 0;
      if (prev > index) return prev - 1;
      if (prev >= next.length) return next.length - 1;
      return prev;
    });
    if (next.length === 0) setIsAddingMore(false);
  };

  const handleMoveImage = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= selectedImages.length) return;
    const next = [...selectedImages];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setSelectedImages(next);
    syncOriginalPreview(next);
    setPreviewIndex((prev) => {
      if (prev === index) return target;
      if (index < prev && target >= prev) return prev - 1;
      if (index > prev && target <= prev) return prev + 1;
      return prev;
    });
  };

  const handleStartAddMore = () => {
    if (!canAddMore) {
      showCustomModal(t.maxPhotosReached);
      return;
    }
    setIsAddingMore(true);
  };

  const handleCancelAddMore = () => {
    stopCamera();
    setIsAddingMore(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-md">
        <div className="mb-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div className="justify-self-start">
            {selectedImages.length > 0 ? (
              <button
                type="button"
                className="text-gray-600 font-semibold"
                onClick={handleResetSelectedImages}
                aria-label={t.cancel}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            ) : null}
          </div>
          <h2 className="justify-self-center text-center text-xl font-semibold text-gray-800">
            {t.uploadTitle}
          </h2>
          <div className="justify-self-end">
            <LanguageToggle />
          </div>
        </div>

        {isLoggedIn ? (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">
                {user?.email || t.loggedIn}
              </p>
              <p className="mt-0.5 truncate text-xs text-gray-500">
                {t.quotaRemaining}{' '}
                <span className="font-semibold text-gray-700">
                  {quota?.total_remaining ?? '…'}
                </span>
                {quota != null && (
                  <span>
                    {' '}
                    · {t.quotaFree(quota.free_remaining, quota.free_limit)}
                    {quota.credit_balance > 0
                      ? ` ${t.quotaCredit(quota.credit_balance)}`
                      : ''}
                  </span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dispatch(logout())}
              className="inline-flex shrink-0 self-center cursor-pointer items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-600 transition duration-200 hover:border-red-300 hover:bg-red-100 hover:text-red-700 active:scale-[0.98]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              {t.logout}
            </button>
          </div>
        ) : (
          <div className="mb-4 space-y-2">
            <p className="text-sm text-center text-gray-600">
              {t.loginRequiredHint}
            </p>
            <GoogleLoginButton onSuccess={() => dispatch(loadQuota())} />
          </div>
        )}

        <div
          className="relative rounded-md border-2 border-dashed border-gray-400 p-4 mb-4 flex items-center justify-center overflow-hidden"
          style={{ minHeight: '200px' }}
        >
          {isCameraActive ? (
            <video
              ref={videoRef}
              className="w-full h-auto rounded-md"
              autoPlay
              playsInline
            />
          ) : selectedImages.length > 0 ? (
            <img
              src={
                selectedImages[
                  Math.min(previewIndex, selectedImages.length - 1)
                ].preview
              }
              alt={t.photoSegmentAlt(
                Math.min(previewIndex, selectedImages.length - 1) + 1
              )}
              className="w-full h-auto object-contain rounded-md"
            />
          ) : (
            <div className="text-center text-gray-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto h-12 w-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-sm mt-2">{t.chooseGalleryOrPhoto}</p>
            </div>
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {selectedImages.length > 0 && !isCameraActive && (
          <div className="mb-4 space-y-3">
            <p className="text-xs text-gray-500 text-center">{t.multiPhotoHint}</p>
            <ul className="flex flex-col gap-2">
              {selectedImages.map((img, index) => (
                <li
                  key={`${index}-${img.preview.slice(0, 32)}`}
                  className={`flex items-center gap-2 rounded-md border p-2 transition ${
                    index === previewIndex
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewIndex(index)}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  >
                    <span className="w-5 shrink-0 text-center text-xs font-semibold text-gray-600">
                      {index + 1}
                    </span>
                    <img
                      src={img.preview}
                      alt={t.photoSegmentAlt(index + 1)}
                      className="h-14 w-14 shrink-0 rounded object-cover"
                    />
                  </button>
                  <div className="ml-auto flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMoveImage(index, -1)}
                      disabled={index === 0 || loading}
                      className="rounded p-1.5 text-gray-600 hover:bg-gray-200 disabled:opacity-40"
                      aria-label={t.movePhotoUp}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 15l7-7 7 7"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveImage(index, 1)}
                      disabled={index === selectedImages.length - 1 || loading}
                      className="rounded p-1.5 text-gray-600 hover:bg-gray-200 disabled:opacity-40"
                      aria-label={t.movePhotoDown}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      disabled={loading}
                      className="rounded p-1.5 text-red-600 hover:bg-red-50 disabled:opacity-40"
                      aria-label={t.removePhoto}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif"
          onChange={handleFileChange}
          className="hidden"
          ref={fileInputRef}
        />

        {selectedImages.length > 0 && !showCaptureActions ? (
          <div className="flex flex-col space-y-2">
            {canAddMore && (
              <button
                type="button"
                onClick={handleStartAddMore}
                disabled={loading}
                className="w-full border border-blue-500 text-blue-600 hover:bg-blue-50 font-bold py-3 rounded-md transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.addNextPhoto}
              </button>
            )}
            <LoginRequiredButton
              locked={!isLoggedIn}
              disabled={loading}
              onClick={handleSubmit}
              className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
            >
              {loading ? t.submitting : t.submit}
            </LoginRequiredButton>
            <button
              onClick={handleResetSelectedImages}
              className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {t.cancel}
            </button>
          </div>
        ) : isCameraActive ? (
          <div className="flex flex-col space-y-2">
            <button
              onClick={handleTakePhoto}
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
            >
              {t.takePhoto}
            </button>
            <button
              onClick={() => {
                stopCamera();
                if (selectedImages.length > 0) setIsAddingMore(false);
              }}
              className="bg-red-500 hover:bg-red-700 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
            >
              {t.cancelCamera}
            </button>
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            <LoginRequiredButton
              locked={!isLoggedIn}
              onClick={handleChooseFromGallery}
              className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
            >
              {t.chooseFromGallery}
            </LoginRequiredButton>
            <LoginRequiredButton
              locked={!isLoggedIn}
              onClick={startCamera}
              className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
            >
              {t.takePhoto}
            </LoginRequiredButton>
            {isAddingMore && selectedImages.length > 0 && (
              <button
                type="button"
                onClick={handleCancelAddMore}
                className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 rounded-md transition duration-300 ease-in-out"
              >
                {t.cancel}
              </button>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
            <p className="text-lg font-semibold mb-4">{modalMessage}</p>
            <button
              onClick={closeCustomModal}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out"
            >
              {t.ok}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ReceiptUpload;
