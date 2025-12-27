import { v2 as cloudinary } from 'cloudinary'
import { NextResponse } from 'next/server'

export async function POST() {
  const timestamp = Math.round(new Date().getTime() / 1000)

  // Bạn có thể thêm các tùy chỉnh như folder, transformation ở đây
  const paramsToSign = {
    timestamp,
    folder: 'my_blog_imgs', // Thư mục lưu trữ trên Cloudinary
  }

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET!,
  )

  return NextResponse.json({ signature, timestamp })
}
