'use client';

import React from 'react';
import { IKContext, IKUpload } from 'imagekitio-react';

interface ImageUploadProps {
    onSuccess: (res: any) => void;
    onError: (err: any) => void;
    publicKey: string;
    urlEndpoint: string;
}

const authenticator = async () => {
    try {
        const response = await fetch('/api/imagekit/auth');

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Request failed with status ${response.status}: ${errorText}`);
        }

        const data = await response.json();
        const { signature, expire, token } = data;
        return { signature, expire, token };
    } catch (error: any) {
        throw new Error(`Authentication request failed: ${error.message}`);
    }
};

export default function ImageUpload({ onSuccess, onError, publicKey, urlEndpoint }: ImageUploadProps) {
    if (!publicKey || !urlEndpoint) {
        return (
            <div className="mt-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                <p className="font-bold">Image Upload Not Configured</p>
                <p>Please ensure NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY and NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT are set in .env</p>
            </div>
        );
    }

    return (
        <div className="mt-2 flex justify-center px-6 py-10 border-2 border-indigo-100 border-dashed rounded-xl bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer group">
            <div className="space-y-4 text-center">
                <div className="mx-auto h-12 w-12 text-indigo-400 group-hover:text-indigo-600 transition-colors">
                    <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>

                <IKContext
                    urlEndpoint={urlEndpoint}
                    publicKey={publicKey}
                    authenticator={authenticator}
                >
                    <IKUpload
                        fileName="smart-campus-req-image"
                        useUniqueFileName={true}
                        validateFile={(file: File) => file.size < 5000000} // 5MB
                        onError={onError}
                        onSuccess={onSuccess}
                        className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2.5 file:px-6
              file:rounded-full file:border-0
              file:text-sm file:font-bold
              file:bg-indigo-600 file:text-white
              hover:file:bg-indigo-700
              cursor-pointer"
                    />
                </IKContext>
                <div className="text-xs text-gray-500">
                    <p className="font-medium text-gray-900 group-hover:text-indigo-700">Click to upload or drag and drop</p>
                    <p className="mt-1">PNG, JPG, GIF up to 5MB</p>
                </div>
            </div>
        </div>
    );
}
