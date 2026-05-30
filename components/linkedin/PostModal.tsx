"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import type { PostType, PostStatus, LinkedInPost } from "@/lib/mock-data"

type NewPost = Omit<LinkedInPost, "id" | "createdAt">

type PostModalProps = {
  open: boolean
  onClose: () => void
  onAdd: (post: NewPost) => void
}

const POST_TYPES: PostType[] = ["article", "carousel", "image", "vidéo", "texte"]
const POST_STATUSES: PostStatus[] = ["backlog", "brouillon", "programmé", "publié"]

const inputClass =
  "w-full bg-zinc-900 border border-zinc-700 rounded-md px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"

const labelClass = "block text-xs font-medium text-zinc-400 mb-1.5"

export function PostModal({ open, onClose, onAdd }: PostModalProps) {
  const [caption, setCaption] = useState("")
  const [type, setType] = useState<PostType>("texte")
  const [status, setStatus] = useState<PostStatus>("backlog")
  const [scheduledFor, setScheduledFor] = useState("")

  const showDate = status === "programmé" || status === "publié"
  const isValid = caption.trim().length > 0

  function resetForm() {
    setCaption("")
    setType("texte")
    setStatus("backlog")
    setScheduledFor("")
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return

    onAdd({
      caption: caption.trim(),
      type,
      status,
      ...(showDate && scheduledFor ? { scheduledFor } : {}),
    })

    resetForm()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent className="bg-surface-card border-zinc-800 text-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white text-base">Nouvelle idée</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label htmlFor="modal-caption" className={labelClass}>
              Caption
            </label>
            <textarea
              id="modal-caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={4}
              maxLength={3000}
              placeholder="De quoi parle ce post ?"
              className={inputClass + " resize-none"}
            />
            <p className="text-xs text-zinc-600 mt-1 text-right tabular-nums">
              {caption.length}/3000
            </p>
          </div>

          <div>
            <label htmlFor="modal-type" className={labelClass}>
              Type de post
            </label>
            <select
              id="modal-type"
              value={type}
              onChange={(e) => setType(e.target.value as PostType)}
              className={inputClass}
            >
              {POST_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modal-status" className={labelClass}>
              Statut
            </label>
            <select
              id="modal-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PostStatus)}
              className={inputClass}
            >
              {POST_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {showDate && (
            <div>
              <label htmlFor="modal-date" className={labelClass}>
                Date de publication
              </label>
              <input
                id="modal-date"
                type="date"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
                className={inputClass}
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleClose}
              className="text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={!isValid}
              className="bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ajouter
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
