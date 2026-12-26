import {
  giftCardStyles,
  GIFT_CARD_PERSONALIZATION_FEE,
  GIFT_MESSAGE_MAX,
  GIFT_RECIPIENT_MAX,
} from "@/data/gift";
import { getMessageError, getRecipientError } from "@/lib/gift";
import { formatPrice } from "@/lib/format";
import GiftCardPreview from "./GiftCardPreview";

export default function GiftCardStep({ gift, dispatch }) {
  const recipientError = getRecipientError(gift.recipient);
  const messageError = getMessageError(gift.message);

  return (
    <div>
      <label htmlFor="include-gift-card" className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
        <input
          id="include-gift-card"
          type="checkbox"
          checked={gift.includeCard}
          onChange={(event) => dispatch({ type: "setCardIncluded", includeCard: event.target.checked })}
          className="h-5 w-5 accent-champagne"
        />
        Include a gift card
      </label>

      {gift.includeCard ? (
        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="gift-recipient" className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Recipient name</label>
              <span className="text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">Optional</span>
            </div>
            <input
              id="gift-recipient"
              value={gift.recipient}
              onChange={(event) => dispatch({ type: "setRecipient", value: event.target.value })}
              maxLength={GIFT_RECIPIENT_MAX}
              autoComplete="off"
              placeholder="e.g. Amara"
              aria-invalid={Boolean(recipientError)}
              aria-describedby={`gift-recipient-help${recipientError ? " gift-recipient-error" : ""}`}
              className="mt-4 min-h-11 w-full border border-line bg-transparent px-4 py-3 text-sm text-ink placeholder:text-muted-dark focus:border-champagne"
            />
            <div className="mt-2 flex justify-between gap-4 text-xs">
              <span id="gift-recipient-help" className="text-muted-dark">Up to {GIFT_RECIPIENT_MAX} characters</span>
              <span className={recipientError ? "text-red-700" : "text-muted-dark"}>{gift.recipient.length}/{GIFT_RECIPIENT_MAX}</span>
            </div>
            {recipientError ? <p id="gift-recipient-error" role="alert" className="mt-2 text-xs text-red-700">{recipientError}</p> : null}
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="gift-message" className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Personal gift message</label>
              <span className="text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">Optional</span>
            </div>
            <textarea
              id="gift-message"
              value={gift.message}
              onChange={(event) => dispatch({ type: "setMessage", value: event.target.value })}
              maxLength={GIFT_MESSAGE_MAX}
              rows={5}
              placeholder="Write a note to keep..."
              aria-invalid={Boolean(messageError)}
              aria-describedby={`gift-message-help${messageError ? " gift-message-error" : ""}`}
              className="mt-4 w-full resize-y border border-line bg-transparent px-4 py-3 text-sm leading-6 text-ink placeholder:text-muted-dark focus:border-champagne"
            />
            <div className="mt-2 flex justify-between gap-4 text-xs">
              <span id="gift-message-help" className="text-muted-dark">Up to {GIFT_MESSAGE_MAX} characters</span>
              <span className={messageError ? "text-red-700" : "text-muted-dark"}>{gift.message.length}/{GIFT_MESSAGE_MAX}</span>
            </div>
            {messageError ? <p id="gift-message-error" role="alert" className="mt-2 text-xs text-red-700">{messageError}</p> : null}
          </div>

          <fieldset>
            <legend className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-champagne-dark">Card style</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {giftCardStyles.map((style) => {
                const isSelected = gift.cardStyle.id === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => dispatch({ type: "selectCardStyle", cardStyle: style })}
                    className={`flex items-center gap-3 border p-3 text-left transition-colors ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
                  >
                    <span className="h-9 w-9 shrink-0 rounded-sm border border-ink/15" style={{ backgroundColor: style.value }} />
                    <span>
                      <span className="block text-xs text-ink">{style.name}</span>
                      <span className="mt-1 block text-[0.58rem] text-muted-dark">{style.price ? `+ ${formatPrice(style.price)}` : "Included"}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="max-w-[240px]">
            <GiftCardPreview cardStyle={gift.cardStyle} recipient={gift.recipient} message={gift.message} />
          </div>
          <p className="text-xs leading-5 text-muted-dark">Personalizing the recipient or message adds {formatPrice(GIFT_CARD_PERSONALIZATION_FEE)}. Both fields are optional.</p>
        </div>
      ) : (
        <p className="mt-6 border border-line bg-cream/40 p-5 text-sm leading-6 text-muted-dark">No gift card will be included. You can turn it back on at any time.</p>
      )}
    </div>
  );
}
