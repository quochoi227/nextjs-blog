'use client'

import { useRef, useState } from 'react'
import clsx from 'clsx'
import { updatePost } from '@/lib/actions'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import TextareaAutosize from 'react-textarea-autosize'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Post } from '@/types/blog'

export default function Form({ post }: { post: Post }) {
  const [coverName, setCoverName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [coverUrl, setCoverUrl] = useState<string | null>(post.image || null)

  // -------------
  const [markdown, setMarkdown] = useState<string>(post.content || '')
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  // -------------

  function onBrowse() {
    fileInputRef.current?.click()
  }

  function onCoverFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    setCoverName(file ? file.name : null)
    if (file) {
      uploadImage(file).then((res) => {
        setCoverUrl(res?.secureUrl)
      })
    }
  }

  function onCoverDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) setCoverName(file.name)
    if (file) {
      uploadImage(file).then((res) => {
        setCoverUrl(res?.secureUrl)
      })
    }
  }

  function onCoverDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
  }

  // async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  //   e.preventDefault()
  //   setCoverName(null)
  // }

  const uploadImage = async (file: File) => {
    try {
      // 1. Lấy chữ ký từ Server của bạn
      const signRes = await fetch('/api/sign-cloudinary', { method: 'POST' })
      const { signature, timestamp } = await signRes.json()

      // 2. Chuẩn bị FormData để gửi lên Cloudinary
      const formData = new FormData()
      formData.append('file', file)
      formData.append('signature', signature)
      formData.append('timestamp', timestamp)
      formData.append('api_key', process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY!)
      formData.append('folder', 'my_blog_imgs') // Phải khớp với params ở Server

      // 3. Thực hiện upload
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: 'POST',
          body: formData,
        },
      )

      const data = await res.json()
      return { secureUrl: data.secure_url, publicId: data.public_id }
    } catch (error) {
      console.error('Signed Upload failed', error)
      return null
    }
  }

  const insertTextAtCursor = (textToInsert: string) => {
    const textarea = textareaRef.current
    const start = textarea?.selectionStart || 0
    const end = textarea?.selectionEnd || 0
    const newText =
      markdown.slice(0, start) + textToInsert + markdown.substring(end)

    setMarkdown(newText)

    setTimeout(() => {
      if (textarea) {
        textarea.selectionStart = textarea.selectionEnd =
          start + textToInsert.length
        textarea.focus()
      }
    }, 10)
  }

  // Xử lý dán ảnh
  const handlePaste = async (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const item = e.clipboardData.items[0]
    setIsUploading(true)
    if (item?.type.includes('image')) {
      e.preventDefault()
      const file = item.getAsFile()
      const res = await uploadImage(file!)
      if (res?.secureUrl) {
        insertTextAtCursor(`\n![image](${res.secureUrl})\n`)
      }
    }
    setIsUploading(false)
  }

  // Xử lý thả ảnh
  const handleDrop = async (e: React.DragEvent<HTMLTextAreaElement>) => {
    e.preventDefault()
    setIsUploading(true)
    const file = e.dataTransfer.files[0]
    if (file && file.type.includes('image')) {
      const res = await uploadImage(file)
      if (res?.secureUrl) {
        insertTextAtCursor(`\n![image](${res.secureUrl})\n`)
      }
    }
    setIsUploading(false)
  }

  const updatePostById = updatePost.bind(null, String(post.id))

  return (
    <form action={updatePostById} className="flex justify-center">
      <div className="w-full max-w-5xl rounded-2xl bg-white/90 p-6 shadow-sm ring-1 ring-slate-100 lg:p-8">
        {/* Header */}
        <header className="border-b border-slate-200 pb-5">
          <p className="text-primary text-xs font-semibold tracking-[0.25em] uppercase">
            Edit Post
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Chỉnh sửa bài viết
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Cập nhật tiêu đề, mô tả, ảnh cover hoặc nội dung bài viết.
          </p>
        </header>

        <div className="mt-6 space-y-6">
          {/* Post Title */}
          <div className="max-w-2xl">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-slate-700"
            >
              Post Title
            </label>
            <input
              id="title"
              name="title"
              placeholder="Nhập tiêu đề bài viết"
              className="focus:border-primary focus:ring-primary/20 mt-2 block h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none"
              defaultValue={post.title}
            />
          </div>

          {/* Short Excerpt */}
          <div className="max-w-2xl">
            <label
              htmlFor="excerpt"
              className="block text-sm font-medium text-slate-700"
            >
              Short Excerpt
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              placeholder="Mô tả ngắn gọn nội dung chính của bài viết..."
              className="focus:border-primary focus:ring-primary/20 mt-2 block min-h-30 w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:outline-none"
              defaultValue={post.excerpt}
            />
          </div>

          {/* Cover Image */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Cover Image
                </p>
                <p className="text-xs text-slate-500">
                  Kéo thả hoặc chọn một ảnh để cập nhật ảnh đại diện bài viết.
                </p>
              </div>
            </div>

            {!coverUrl && (
              <div
                onDrop={onCoverDrop}
                onDragOver={onCoverDragOver}
                className="hover:border-primary/40 hover:bg-primary/5 flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 px-6 py-10 text-center transition"
              >
                <p className="text-sm font-semibold text-slate-900">
                  Upload hoặc chọn Cover Image
                </p>
                <p className="text-xs text-slate-500">
                  Kéo thả ảnh vào đây, hoặc nhấn nút bên dưới để chọn tệp.
                </p>
                <button
                  type="button"
                  onClick={onBrowse}
                  className="bg-primary hover:bg-primary/90 mt-1 inline-flex h-9 items-center rounded-full px-4 text-xs font-medium text-white shadow-sm transition"
                >
                  Chọn ảnh
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={onCoverFileChange}
                  className="hidden"
                />
                {coverName && (
                  <span className="text-xs text-slate-500">
                    Đã chọn: {coverName}
                  </span>
                )}
              </div>
            )}

            {coverUrl && (
              <div className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-700">Preview</p>
                  <button
                    type="button"
                    onClick={() => setCoverUrl('')}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="relative h-56 w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={coverUrl}
                    alt="Cover Preview"
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 600px, 100vw"
                  />
                </div>
              </div>
            )}

            <input
              value={coverUrl || ''}
              readOnly
              name="image"
              className="hidden"
            />
          </section>

          {/* Markdown editor */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700">
                  Nội dung bài viết
                </p>
                <p className="text-xs text-slate-500">
                  Soạn thảo bằng Markdown. Có thể kéo thả hoặc dán ảnh trực
                  tiếp, hệ thống sẽ tự upload.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {/* CỘT NHẬP LIỆU */}
              <div className="relative rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
                {isUploading && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-slate-900/40">
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">
                      Đang tải ảnh...
                    </span>
                  </div>
                )}
                <TextareaAutosize
                  name="content"
                  ref={textareaRef}
                  value={markdown}
                  onChange={(e) => setMarkdown(e.target.value)}
                  onPaste={handlePaste}
                  onDrop={handleDrop}
                  placeholder="Kéo thả hoặc dán ảnh, sau đó chỉnh sửa nội dung Markdown..."
                  className="min-h-65 w-full resize-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>

              {/* CỘT PREVIEW */}
              <div className="prose prose-slate h-fit max-h-105 overflow-auto rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-800">
                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                  {markdown || 'Chưa có nội dung...'}
                </ReactMarkdown>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex w-full items-center justify-end border-t border-slate-200 pt-4">
            <button
              type="submit"
              className={clsx(
                'inline-flex h-10 items-center justify-center rounded-full px-6 text-sm font-semibold shadow-sm transition',
                'bg-primary hover:bg-primary/90 text-white',
              )}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
