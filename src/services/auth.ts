import baseApi from "./baseApi";

export interface LoginRequest {
    mobileNumber:string,
    password:string,
}

export interface SendOtpRequest {
    mobileNumber: string;
}

export interface VerifyOtpRequest {
    mobileNumber: string;
    otp: string;
    name?: string;
}

export interface AuthResponse {
    token:string;
    roles:string[];
    user?: {
        mobileNumber?: string;
        name?: string;
    };
}

export const login = async (data:LoginRequest):Promise<AuthResponse> =>{
    const response = await baseApi.post<AuthResponse>('/auth/login' , data);
    return response.data;
}

export interface SendOtpResponse {
    success: boolean;
    message: string;
    deliveryMode?: 'sms' | 'dev-fallback';
    provider?: string;
    gatewayError?: string;
    devOtp?: string;
    expiresInSeconds?: number;
}

export const sendOtp = async (data: SendOtpRequest): Promise<SendOtpResponse> => {
    // Call the OTP API route
    const localRes = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', mobileNumber: data.mobileNumber })
    });
    const result = await localRes.json();
    if (!localRes.ok || !result.success) {
        throw new Error(result.message || 'Failed to send OTP to mobile number');
    }
    return result;
}

export const verifyOtp = async (data: VerifyOtpRequest): Promise<AuthResponse> => {
    const localRes = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'verify',
            mobileNumber: data.mobileNumber,
            otp: data.otp,
            name: data.name,
        })
    });
    const resData = await localRes.json();
    if (!localRes.ok || !resData.success) {
        throw new Error(resData.message || 'Invalid OTP. Please check and try again.');
    }
    return {
        token: resData.token || `jwt-${Date.now()}`,
        roles: ['ROLE_USER'],
        user: {
            name: resData.user?.name || data.name,
            mobileNumber: data.mobileNumber,
        }
    };
}