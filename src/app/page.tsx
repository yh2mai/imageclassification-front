"use client"
import Image from "next/image";
import defaultBird from "@/../public/bird.jpg"; 
import { useRef,useState } from "react"

export default function Home() {
    const [imageUrl, setImageUrl] = useState<string>();
    const [isUploading, setIsUploading] = useState(false);
    const [predictResult, setpredictResult] = useState<string>();

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    return (
        <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
                <p>Upload an image of one of the following and see if our model could classify it correctly!<br />(airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck)</p>
                <div>
                    <Image
                        src={imageUrl ? imageUrl : defaultBird}
                        width={640}
                        height={480}
                        alt="Picture to predict"
                    />
                </div>
                <div>
                    <input ref={fileInputRef}
                        type="file"
                        disabled={isUploading}
                        className="absolute right-[9999px]"
                        onChange={async (e) => {
                            const file = e.target.files?.[0] as File;
                            setIsUploading(true);
                            const data = new FormData();
                            data.set("file", file);
                            const response = await fetch("/api/files", {
                                method: "POST",
                                body: data,
                            });
                            const gatewayJson = await response.json();
                            setImageUrl(gatewayJson.url);
                            // Pass the Url to back end server to get the result of the classification
                            const result_response = await fetch(`/api/files?url=${gatewayJson.url}`, {
                                method: "GET",
                            });
                            const result = await result_response.json()
                            setpredictResult(result.predict_result);
                            setIsUploading(false);
                        }}
                    />
                    <button
                        className="mt-5 bg-blue-500 px-4 py-2 text-white rounded-sm self-center font-semibold"
                        disabled={isUploading}
                        onClick={() => { fileInputRef.current?.click(); }}>
                        {isUploading ? "Uploading..." : "Upload image"}
                    </button>
                </div>
                <div>
                    <p>Prediction: It's a {predictResult? predictResult : 'Bird'}</p>
                </div>
            </main>
        </div>
    );
}