import { useState } from 'react'
import { Check, Copy, QrCode, Share2, X, Download, MessageCircle } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useLanguage } from '../hooks/useLanguage'
import { wedding } from '../config/wedding.config'
import { asset } from '../utils/helpers'
import { Modal } from '../components/Modal'
import { Lotus } from '../components/Ornaments'
export function Sharing() {
  const { t, lang } = useLanguage()
  const [qr, setQr] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const [shareError, setShareError] = useState(false)
  const shareText = `${t.weddingInvitation}\n${wedding.sharing.title}\n${t.date}`
  async function copy() {
    try {
      await navigator.clipboard.writeText(wedding.sharing.url)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopyError(true)
    }
  }
  async function nativeShare() {
    try {
      await navigator.share({
        title: wedding.sharing.title,
        text: shareText,
        url: wedding.sharing.url,
      })
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setShareError(true)
    }
  }
  return (
    <section className="section sharing-section">
      <Lotus />
      <h2>{t.shareHeading}</h2>
      <p>{t.shareNote}</p>
      <div className="sharing-buttons">
        <a
          className="button outline"
          href={`https://wa.me/?text=${encodeURIComponent(shareText + '\n' + wedding.sharing.url)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" size={16} />
          {t.whatsapp}
        </a>
        <button className="button outline" onClick={copy}>
          {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}{' '}
          {copied ? t.copied : t.copy}
        </button>
        {typeof navigator.share === 'function' && (
          <button className="button outline" onClick={nativeShare}>
            <Share2 aria-hidden="true" size={16} />
            {t.share}
          </button>
        )}
        <button className="button outline qr-button" onClick={() => setQr(true)} aria-label={t.qr}>
          <QrCode aria-hidden="true" size={18} />
          <span>QR</span>
        </button>
        {wedding.media.invitationCard && (
          <a href={asset(wedding.media.invitationCard)} download className="button outline">
            <Download aria-hidden="true" size={16} />
            {t.download}
          </a>
        )}
      </div>
      <div role="status">
        {copied && <p className="sr-only">{t.copied}</p>}
        {(copyError || shareError) && (
          <p className="share-fallback">
            {t.copyError} <a href={wedding.sharing.url}>{wedding.sharing.url}</a>
          </p>
        )}
      </div>
      {qr && (
        <Modal label={t.qr} onClose={() => setQr(false)} className="qr-modal">
          <button
            className="icon-button modal-close"
            aria-label={t.close}
            onClick={() => setQr(false)}
          >
            <X aria-hidden="true" />
          </button>
          <Lotus />
          <h3>{t.qr}</h3>
          <QRCodeSVG
            value={wedding.sharing.url}
            size={220}
            level="M"
            bgColor="#F9E8C9"
            fgColor="#082920"
            marginSize={4}
          />
          <p>
            {wedding.groom.name[lang]} & {wedding.bride.name[lang]}
          </p>
          <small>{t.date}</small>
        </Modal>
      )}
    </section>
  )
}
