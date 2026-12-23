import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaTimes } from 'react-icons/fa'

type ZoomableImageProps = {
    src: string
    alt: string
    className?: string
    buttonClassName?: string
    style?: React.CSSProperties
    loading?: 'lazy' | 'eager'
}

const EnlargedImage: React.FC<{ src: string; alt: string; onClose: () => void }> = ({ src, alt, onClose }) => {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current
        const previousOverflow = document.body.style.overflow
        if (dialog && !dialog.open) dialog.showModal()
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = previousOverflow
        }
    }, [])

    // Closing the dialog itself (rather than just unmounting it) returns focus to the photo that was clicked
    const close = () => dialogRef.current?.close()

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-label={alt}
            onClose={onClose}
            onClick={close}
            className='fixed inset-0 m-0 h-full w-full max-h-none max-w-none bg-black/80 backdrop:bg-transparent'
        >
            <div className='flex h-full w-full items-center justify-center px-4 py-16 md:px-16'>
                <img src={src} alt={alt} onClick={(e) => e.stopPropagation()} className='max-h-full max-w-full rounded-lg' />
            </div>
            <button
                type='button'
                aria-label='Close photo'
                className='absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-2xl text-white hover:bg-black'
            >
                <FaTimes aria-hidden='true' />
            </button>
        </dialog>,
        document.body
    )
}

// A photo that opens large when clicked. Close it with the X, Esc, or a click anywhere off the photo.
const ZoomableImage: React.FC<ZoomableImageProps> = ({ src, alt, className = '', buttonClassName = '', style, loading }) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <button type='button' aria-label={`Enlarge photo: ${alt}`} onClick={() => setIsOpen(true)} className={`block cursor-zoom-in ${buttonClassName}`}>
                <img src={src} alt={alt} loading={loading} style={style} className={className} />
            </button>
            {isOpen && <EnlargedImage src={src} alt={alt} onClose={() => setIsOpen(false)} />}
        </>
    )
}

export default ZoomableImage
