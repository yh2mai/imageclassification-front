import { NextResponse, NextRequest } from "next/server";
import { pinata } from "@/utils/config";

export const config = {
    api: {
        bodyParser: false,
    },
};

export async function POST(request: NextRequest) {
    try {
        const data = await request.formData();
        const authTest = await pinata.testAuthentication();
        console.log(authTest);
        const file: File | null = data.get("file") as unknown as File;
        const url = await pinata.upload.public.createSignedURL({
            expires: 3600,
        });
        const response = await pinata.upload.public.file(file).url(url);
        const cid = response.cid;
        const gatewayUrl = `${await pinata.gateways.public.convert(cid)}?pinataGatewayToken=${process.env.PINATA_GATEWAY_TOKEN}`;
        return NextResponse.json({ url: gatewayUrl }, { status: 200 });
    } catch (e) {
        console.log(e);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        // Extract query parameter from the request URL
        const url = request.nextUrl.searchParams.get("url");

        if (!url) {
            return NextResponse.json(
                { error: "Missing 'url' parameter" },
                { status: 400 }
            );
        }

        // Make a call to the backend Flask API
        const API_URL = process.env.BACK_ENDPOINT;

        const response = await fetch(`${API_URL}/predict?url=${encodeURIComponent(url)}`);

        // Handle backend errors
        if (!response.ok) {
            const errorText = await response.text();
            return NextResponse.json({ error: errorText }, { status: response.status });
        }

        // Parse backend response JSON
        const data = await response.json();

        return NextResponse.json({ predict_result: data.predict_result }, { status: 200 });

    } catch (e) {
        console.error(e);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}