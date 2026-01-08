import ImageKit from 'imagekit';
import { NextResponse } from 'next/server';

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY || 'place_holder',
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY || 'place_holder',
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || 'place_holder',
});

export async function GET() {
    try {
        const authenticationParameters = imagekit.getAuthenticationParameters();
        return NextResponse.json(authenticationParameters);
    } catch (error) {
        console.error('ImageKit Auth Error:', error);
        return NextResponse.json({ error: 'Auth failed' }, { status: 500 });
    }
}
