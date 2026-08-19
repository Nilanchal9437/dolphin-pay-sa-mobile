"use client";

import { useState, useRef, useEffect } from "react";
import { FaUpload, FaShieldAlt } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import Link from "next/link";
import Button from "@/src/components/Button";
import { useSearchParams } from "next/navigation";
import { uploadDocument } from "@/src/features/document/apis/uploadDocument";
import getKycProject from "@/src/features/document/apis/getKycProject";
import { toast } from "sonner";
import getFolder from "./apis/getFolder";
import getBinary from "./apis/getBinary";
import getProjectTask from "./apis/getProjectTask";

export default function VerificationUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>("");
  const [base64, setBase64] = useState<string | null>(null);
  const search = useSearchParams();
  const params = new URLSearchParams(search);
  const nationality = `${search.get("nationality")}`;

  const inputRef = useRef<HTMLInputElement>(null);

  const MAX_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];

  // Cleanup preview URL (prevent memory leaks)
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (selectedFile: File) => {
    setError("");

    // Validate type
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setFile(null);
      setPreviewUrl(null);
      setError("Only PDF, PNG, or JPG files are allowed.");
      return;
    }

    // Validate size
    if (selectedFile.size > MAX_SIZE) {
      setFile(null);
      setPreviewUrl(null);
      setError("File size must be less than 5MB.");
      return;
    }

    // Convert file to Base64
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result as string;
      const pureBase64 = base64.split(",")[1];
      setBase64(pureBase64);
      setFile(selectedFile);
    };

    reader.readAsDataURL(selectedFile);

    // Create preview URL
    const url = URL.createObjectURL(selectedFile);
    setPreviewUrl(url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [cameraStarted, setCameraStarted] = useState(false);
  const [selfie, setSelfie] = useState<string | null>(null);
  const [base64Selfie, setBase64Selfie] = useState<string | null>(null);
  const [submitLoader, setSubmitLoader] = useState<boolean>(false);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    setCameraStarted(true);

    // Wait until the video is rendered
    requestAnimationFrame(async () => {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    });
  };

  useEffect(() => {
    startCamera();
  }, []);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const capture = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/jpeg");
    setSelfie(image);
    setBase64Selfie(image.split(",")[1]);

    // Stop the camera
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    // Remove the stream from the video element
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraStarted(false);
  };

  const retakePhoto = async () => {
    // Remove captured image
    setSelfie(null);

    // Stop existing camera stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    // Reset state
    setCameraStarted(false);

    // Small delay to allow the video element to render again
    setTimeout(() => {
      startCamera();
    }, 100);
  };

  const handleSubmit = async () => {
    setSubmitLoader(true);

    const project = await getKycProject();

    if (project.status && project.data.length > 0) {
      const folder = await getFolder(
        parseInt(`${search.get("customerId")}`),
        `${search.get("customerName")}`,
        project.data[0].documents_folder_id[0],
      );

      if (folder.status && folder.data.length > 0) {
        const upload = await uploadDocument(
          [
            {
              name: `${search.get("customerId")}-kyc-document`,
              datas: base64,
              res_model: "res.partner",
              res_id: Number(`${search.get("customerId")}`),
              mimetype: file?.type,
              description: "Kyc document uploaded via API",
            },
          ],
          [
            {
              name: `${search.get("customerId")}-kyc-selfie`,
              datas: base64Selfie,
              res_model: "res.partner",
              res_id: Number(`${search.get("customerId")}`),
              mimetype: "image/jpeg",
              description: "Kyc selfie uploaded via API",
            },
          ],
        );
        if (upload.data && upload.status) {
          const binary = await getBinary(
            Number(`${search.get("customerId")}`),
            folder.data[0].id,
            `${search.get("customerId")}-kyc-document`,
            `${search.get("customerId")}-kyc-selfie`,
            upload.data,
          );

          if (binary.status) {
            const kycTask = await getProjectTask(
              parseInt(`${search.get("customerId")}`),
              `${search.get("customerName")}`,
              17,
              folder.data[0].id,
            );

            if (kycTask.status) {
              window.location.href = `/new-sim/review?${params.toString()}`;
            } else {
              toast.error(
                "Your kyc task is not updated please try again later!",
                {
                  position: "top-center",
                },
              );
            }
          } else {
            toast.error(
              "Your binary kyc task is not updated please try again later!",
              {
                position: "top-center",
              },
            );
          }
        } else {
          toast.error("Your document is not uploaded please try again later!", {
            position: "top-center",
          });
        }
      } else {
        toast.error("Your kyc folder is not created please try again later!", {
          position: "top-center",
        });
      }
    } else {
      toast.error("unable to verify kyc documents. please try again later...", {
        position: "top-center",
      });
    }

    setSubmitLoader(false);
  };

  return (
    <div className="w-full bg-white rounded-2xl p-6 md:p-10 text-center shadow-sm">
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div className="bg-[#E6EEF1] p-6 rounded-full text-[#2C6176] text-2xl">
          <FaShieldAlt />
        </div>
      </div>

      {/* Title */}
      <h1 className="font-bold text-[20px] md:text-[24px] leading-[120%] mb-2">
        Complete Verification
      </h1>

      <p className="text-[14px] text-gray-500 mb-6">
        Upload a copy of your {nationality === "sa" ? "ID" : "Passport"} to
        activate your SIM. Your SIM will be active once verification is
        approved.
      </p>

      {/* Label */}
      <div className="text-left mb-2 font-semibold text-sm">
        {nationality === "sa" ? "Upload SA ID Copy" : "Passport Copy"}*
      </div>

      {/* Upload Box */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="border-2 border-dashed border-gray-300 rounded-xl p-6 md:p-10 cursor-pointer hover:border-[#2C6176] transition"
      >
        {!file ? (
          <div className="flex flex-col items-center text-gray-400">
            <FaUpload className="text-2xl mb-2" />
            <p className="font-medium text-gray-600">
              Click to upload or drag and drop
            </p>
            <p className="text-xs mt-1">PNG, JPG or PDF - max 5MB</p>
          </div>
        ) : (
          <div className="text-center">
            {/* Image Preview */}
            {file.type.includes("image") && previewUrl && (
              <img
                src={previewUrl}
                alt="preview"
                className="mx-auto max-h-40 rounded mb-3"
              />
            )}

            {/* PDF Preview */}
            {file.type === "application/pdf" && previewUrl && (
              <iframe
                src={previewUrl}
                className="w-full h-[80vh] rounded mb-3 border"
              />
            )}

            <p className="text-sm text-gray-500">Click to replace file</p>
          </div>
        )}
      </div>

      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.pdf"
        className="hidden"
        onChange={handleChange}
      />

      {/* Error */}
      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

      <div className="mt-8">
        <h3 className="font-semibold mb-2">Take a Selfie</h3>

        {!selfie && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-[80vh] rounded-xl object-cover ${
                cameraStarted ? "block" : "hidden"
              }`}
            />

            {!cameraStarted ? (
              <Button type="button" variant="filld" onClick={startCamera}>
                Open Camera
              </Button>
            ) : (
              <Button
                type="button"
                variant="filld"
                className="mt-4"
                onClick={capture}
              >
                Capture Photo
              </Button>
            )}
          </>
        )}

        {selfie && (
          <>
            <img src={selfie} className="rounded-xl w-full h-auto" />

            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={retakePhoto}
            >
              Retake Photo
            </Button>
          </>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Info Box */}
      <div className="mt-6 max-w-xl mx-auto border border-yellow-300 bg-yellow-50 rounded-lg p-3 flex items-center gap-2 text-sm text-gray-700">
        <IoMdTime className="text-yellow-500" size={20} />
        Verification in Progress — we'll notify you by email
      </div>

      {/* Button */}
      <div className="flex flex-col-reverse lg:flex-row gap-4 mt-6">
        <Link href="/new-sim/details">
          <Button variant="outline">Back</Button>
        </Link>
        <Button
          className={`gap-x-2 ${
            file
              ? "bg-[#2C6176] hover:opacity-90"
              : "bg-gray-300 cursor-not-allowed"
          }`}
          variant="filld"
          disabled={
            submitLoader || !file || !selfie || !base64Selfie || !base64
          }
          onClick={handleSubmit}
        >
          Submit for Verification &nbsp;
          {submitLoader ? (
            <div className="flex items-center justify-center w-fit h-fit rounded-full">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#C7DFE6] border-t-[#2F5D6C]"></div>
            </div>
          ) : (
            "→"
          )}
        </Button>
      </div>
    </div>
  );
}
