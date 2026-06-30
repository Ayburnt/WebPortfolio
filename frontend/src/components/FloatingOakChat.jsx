import React, { useState } from 'react'
import { createPortal } from 'react-dom'
import OaksLabChat from './OaksLabChat'
import '../assets/styles/floatingChat.css'

export default function FloatingOakChat() {
  const [isOpen, setIsOpen] = useState(false)

  // Use a React Portal to render directly into document.body.
  // This escapes any parent CSS containing blocks (overflow-x: clip, transforms,
  // filters, etc.) that would break position: fixed behaviour.
  const ui = (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fchat-backdrop"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Modal */}
      <div
        className={`fchat-modal ${isOpen ? 'fchat-modal--open' : ''}`}
        role="dialog"
        aria-label="Oak's Lab Visitor Log"
        aria-modal="true"
      >
        {/* Header */}
        <div className="fchat-modal-header">
          <div className="fchat-modal-lights" aria-hidden="true">
            <span className="fchat-light fchat-light--red" />
            <span className="fchat-light fchat-light--yellow" />
            <span className="fchat-light fchat-light--green" />
          </div>
          <span className="fchat-modal-title">OAK'S LAB — VISITOR LOG</span>
          <button
            className="fchat-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close visitor log"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="fchat-modal-body">
          <OaksLabChat />
        </div>
      </div>

      {/* FAB trigger button */}
      <button
        id="oak-lab-float-btn"
        className={`fchat-fab ${isOpen ? 'fchat-fab--active' : ''}`}
        onClick={() => setIsOpen(v => !v)}
        aria-label="Open Oak's Lab Visitor Log"
        title="Oak's Lab — Community Chat"
      >
        <img
          src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/143.gif"
          alt="Snorlax"
          className="fchat-fab-sprite"
          aria-hidden="true"
        />
        <span className="fchat-fab-label">OAK'S LAB</span>
        <span className="fchat-fab-ping" aria-hidden="true" />
      </button>
    </>
  )

  // createPortal renders `ui` as a direct child of <body>,
  // completely bypassing all ancestor CSS stacking contexts.
  return createPortal(ui, document.body)
}
