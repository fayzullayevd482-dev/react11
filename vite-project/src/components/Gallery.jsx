import { useEffect, useRef, useState } from 'react'

const galleryItems = [
  {
    title: 'Mobile CSS',
    category: 'Loyiha',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85',
    alt: 'Interfeys dizayni va rangli maket',
  },
  {
    title: 'Grid',
    category: 'Loyiha',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85',
    alt: 'Zamonaviy arxitektura va grid kompozitsiyasi',
  },
  {
    title: 'Yangiliklar sahifasi',
    category: 'Loyiha',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85',
    alt: 'Noutbukda veb-dasturlash',
  },
  {
    title: 'Diyor',
    category: 'Shaxsiy',
    image: '/Diyor.jpg',
    alt: 'Diyorning portret rasmi',
  },
]

const filters = ['Hammasi', 'Loyiha', 'Shaxsiy']
const galleryDatabaseName = 'diyor-portfolio-gallery'
const galleryStoreName = 'uploads'
const maxGalleryImageSize = 10 * 1024 * 1024

function openGalleryDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(galleryDatabaseName, 1)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(galleryStoreName)) {
        request.result.createObjectStore(galleryStoreName, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function loadUploadedImages() {
  const database = await openGalleryDatabase()
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(galleryStoreName, 'readonly')
      const request = transaction.objectStore(galleryStoreName).getAll()
      let images = []
      request.onsuccess = () => {
        images = request.result
      }
      request.onerror = () => reject(request.error)
      transaction.oncomplete = () => resolve(images)
      transaction.onerror = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

async function saveUploadedImages(images) {
  const database = await openGalleryDatabase()
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(galleryStoreName, 'readwrite')
      const store = transaction.objectStore(galleryStoreName)
      images.forEach((image) => store.put(image))
      transaction.oncomplete = resolve
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

async function removeUploadedImage(id) {
  const database = await openGalleryDatabase()
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(galleryStoreName, 'readwrite')
      transaction.objectStore(galleryStoreName).delete(id)
      transaction.oncomplete = resolve
      transaction.onerror = () => reject(transaction.error)
      transaction.onabort = () => reject(transaction.error)
    })
  } finally {
    database.close()
  }
}

export default function Gallery({ isDark, backgroundColor }) {
  const [activeFilter, setActiveFilter] = useState('Hammasi')
  const [selectedImage, setSelectedImage] = useState(null)
  const [userImages, setUserImages] = useState([])
  const [uploadError, setUploadError] = useState('')
  const [isSavingImages, setIsSavingImages] = useState(false)
  const [isDeleteMode, setIsDeleteMode] = useState(false)
  const fileInputRef = useRef(null)
  const objectUrlsRef = useRef(new Set())
  const allItems = [...userImages, ...galleryItems]
  const visibleItems =
    activeFilter === 'Hammasi'
      ? allItems
      : allItems.filter((item) => item.category === activeFilter)

  useEffect(() => {
    let isMounted = true
    const objectUrls = objectUrlsRef.current
    loadUploadedImages()
      .then((images) => {
        if (!isMounted) return
        setUserImages(images.map((image) => {
          const url = URL.createObjectURL(image.file)
          objectUrlsRef.current.add(url)
          return {
            id: image.id,
            title: image.title,
            category: 'Shaxsiy',
            image: url,
            alt: image.title,
          }
        }))
      })
      .catch(() => {
        if (isMounted) {
          setUploadError('Galereyadagi saqlangan rasmlarni yuklab bo‘lmadi.')
        }
      })

    return () => {
      isMounted = false
      objectUrls.forEach((url) => URL.revokeObjectURL(url))
      objectUrls.clear()
    }
  }, [])

  useEffect(() => {
    if (!selectedImage) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') setSelectedImage(null)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [selectedImage])

  async function handleImageUpload(event) {
    const files = Array.from(event.currentTarget.files || [])
    event.currentTarget.value = ''
    if (files.length === 0) return

    const validFiles = files.filter(
      (file) => file.type.startsWith('image/') && file.size <= maxGalleryImageSize,
    )
    const hasRejectedFiles = validFiles.length !== files.length
    if (validFiles.length === 0) {
      setUploadError('Faqat rasm fayllari va har biri 10 MB gacha bo‘lgan rasmlarni qo‘shish mumkin.')
      return
    }

    setIsSavingImages(true)
    try {
      const records = validFiles.map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: file.name.replace(/\.[^.]+$/, '') || file.name,
        file,
      }))
      await saveUploadedImages(records)
      const newImages = records.map((record) => {
        const url = URL.createObjectURL(record.file)
        objectUrlsRef.current.add(url)
        return {
          id: record.id,
          title: record.title,
          category: 'Shaxsiy',
          image: url,
          alt: record.title,
        }
      })
      setUserImages((current) => [...newImages, ...current])
      setActiveFilter('Hammasi')
      setUploadError(
        hasRejectedFiles
          ? 'Ayrim fayllar rasm emas yoki 10 MB dan katta bo‘lgani uchun qo‘shilmadi.'
          : '',
      )
    } catch {
      setUploadError('Rasmlarni brauzer xotirasiga saqlab bo‘lmadi.')
    } finally {
      setIsSavingImages(false)
    }
  }

  async function handleDeleteImage(image) {
    try {
      await removeUploadedImage(image.id)
      setUserImages((current) => current.filter((item) => item.id !== image.id))
      if (selectedImage?.id === image.id) setSelectedImage(null)
      URL.revokeObjectURL(image.image)
      objectUrlsRef.current.delete(image.image)
      setUploadError('')
    } catch {
      setUploadError('Rasmni galereyadan o‘chirib bo‘lmadi.')
    }
  }

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className={`scroll-mt-[84px] py-20 transition-colors duration-300 sm:py-24 ${
        isDark ? 'bg-black text-white' : 'text-black'
      }`}
      style={{ backgroundColor: isDark ? '#000000' : backgroundColor }}
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left" data-scroll-reveal="left">
            <h2
              id="gallery-heading"
              className="mb-3 text-4xl font-bold tracking-[-0.025em] sm:text-[44px]"
            >
              Galereya
            </h2>
            <p className={isDark ? 'text-white/75' : 'text-[#55555c]'}>
              Loyihalar va ishlar rasmlarini ko‘ring.
            </p>
          </div>
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            data-scroll-reveal="right"
            role="group"
            aria-label="Galereya filtrlari va amallari"
          >
            {filters.map((filter, index) => (
              <button
                key={filter}
                data-scroll-reveal="up"
                style={{ '--scroll-reveal-delay': `${index * 45}ms` }}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? 'border-[#5b45ea] bg-[#5b45ea] text-white'
                    : isDark
                      ? 'border-white/20 text-white hover:bg-white/10'
                      : 'border-[#dfe0e5] bg-white hover:bg-[#f1f1f4]'
                }`}
              >
                {filter}
              </button>
            ))}
            <button
              data-scroll-reveal="up"
              style={{ '--scroll-reveal-delay': '135ms' }}
              type="button"
              onClick={() => setIsDeleteMode((current) => !current)}
              aria-pressed={isDeleteMode}
              aria-label={isDeleteMode ? 'Rasm o‘chirish rejimini o‘chirish' : 'Galereyadan rasm o‘chirish'}
              title={isDeleteMode ? 'O‘chirish rejimini yopish' : 'Galereyadan rasm o‘chirish'}
              className={`flex size-10 items-center justify-center rounded-full border transition ${
                isDeleteMode
                  ? 'border-red-500 bg-red-500 text-white'
                  : isDark
                    ? 'border-white/20 text-white hover:bg-white/10'
                    : 'border-[#dfe0e5] bg-white text-[#c62828] hover:bg-red-50'
              }`}
            >
              <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6" />
              </svg>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              aria-label="Galereyaga rasm tanlash"
            />
            <button
              data-scroll-reveal="up"
              style={{ '--scroll-reveal-delay': '180ms' }}
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isSavingImages}
              aria-label="Galereyaga rasm qo‘shish"
              title="Galereyaga rasm qo‘shish"
              className={`flex size-10 items-center justify-center rounded-full border text-2xl font-medium transition disabled:cursor-wait disabled:opacity-60 ${
                isDark
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-[#dfe0e5] bg-white hover:bg-[#f1f1f4]'
              }`}
            >
              +
            </button>
          </div>
        </div>

        {uploadError && (
          <p role="alert" className="mb-5 text-sm text-red-600">
            {uploadError}
          </p>
        )}
        {isDeleteMode && (
          <p role="status" className="mb-5 text-sm text-[#c62828]">
            O‘zingiz qo‘shgan rasmlarni o‘chirish uchun ularning ustidagi savat belgisini bosing.
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, index) => (
            <div key={item.id || item.title} className="relative">
              <button
                data-scroll-reveal={index % 2 === 0 ? 'left' : 'right'}
                style={{ '--scroll-reveal-delay': `${(index % 4) * 90}ms` }}
                type="button"
                onClick={() => setSelectedImage(item)}
                className={`group w-full overflow-hidden rounded-2xl border text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  isDark ? 'border-white/10 bg-[#15151b]' : 'border-[#e5e5e9] bg-white'
                }`}
                aria-label={`${item.title} rasmini kattalashtirib ko‘rish`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="flex items-center justify-between gap-3 px-4 py-4">
                  <span className="font-semibold">{item.title}</span>
                  <span className={`text-xs ${isDark ? 'text-white/60' : 'text-[#777780]'}`}>
                    {item.category}
                  </span>
                </span>
              </button>
              {isDeleteMode && item.id && (
                <button
                  data-scroll-reveal="up"
                  type="button"
                  onClick={() => handleDeleteImage(item)}
                  aria-label={`${item.title} rasmini o‘chirish`}
                  title="Rasmni o‘chirish"
                  className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-red-600 text-xl text-white shadow-lg transition hover:bg-red-700"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} rasmi`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null)
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full bg-white text-2xl text-black"
            aria-label="Rasmni yopish"
          >
            ×
          </button>
          <figure className="max-h-full max-w-[1100px] text-center">
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 font-semibold text-white">
              {selectedImage.title}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  )
}
