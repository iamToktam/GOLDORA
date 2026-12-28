import {
  giftCardStyles,
  GIFT_CARD_PERSONALIZATION_FEE,
  GIFT_MESSAGE_MAX,
  GIFT_RECIPIENT_MAX,
} from "@/data/gift";
import { getMessageError, getRecipientError } from "@/lib/gift";
import { formatNumber, formatPrice } from "@/lib/format";
import GiftCardPreview from "./GiftCardPreview";

export default function GiftCardStep({ gift, dispatch }) {
  const recipientError = getRecipientError(gift.recipient);
  const messageError = getMessageError(gift.message);

  return (
    <div>
      <label htmlFor="include-gift-card" className="flex min-h-12 cursor-pointer items-center gap-3 text-sm text-ink">
        <input
          id="include-gift-card"
          type="checkbox"
          checked={gift.includeCard}
          onChange={(event) => dispatch({ type: "setCardIncluded", includeCard: event.target.checked })}
          className="h-5 w-5 accent-champagne"
        />
        کارت هدیه را اضافه کنید
      </label>

      {gift.includeCard ? (
        <div className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="gift-recipient" className="text-[14px] font-medium text-champagne-dark">نام گیرنده</label>
              <span className="text-[14px] text-muted-dark">اختیاری</span>
            </div>
            <input
              id="gift-recipient"
              value={gift.recipient}
              onChange={(event) => dispatch({ type: "setRecipient", value: event.target.value })}
              maxLength={GIFT_RECIPIENT_MAX}
              autoComplete="off"
              placeholder="مثلاً آمارا"
              aria-invalid={Boolean(recipientError)}
              aria-describedby={`gift-recipient-help${recipientError ? " gift-recipient-error" : ""}`}
              className="mt-4 min-h-12 w-full border border-line bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted-dark focus:border-champagne"
            />
            <div className="mt-2 flex justify-between gap-4 text-[14px]">
              <span id="gift-recipient-help" className="text-muted-dark">حداکثر {formatNumber(GIFT_RECIPIENT_MAX)} کاراکتر</span>
              <span className={recipientError ? "text-error" : "text-muted-dark"}>{formatNumber(gift.recipient.length)}/{formatNumber(GIFT_RECIPIENT_MAX)}</span>
            </div>
            {recipientError ? <p id="gift-recipient-error" role="alert" className="mt-2 text-[14px] text-error">{recipientError}</p> : null}
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="gift-message" className="text-[14px] font-medium text-champagne-dark">پیام شخصی هدیه</label>
              <span className="text-[14px] text-muted-dark">اختیاری</span>
            </div>
            <textarea
              id="gift-message"
              value={gift.message}
              onChange={(event) => dispatch({ type: "setMessage", value: event.target.value })}
              maxLength={GIFT_MESSAGE_MAX}
              rows={5}
              placeholder="یادداشتی برای نگه داشتن بنویسید..."
              aria-invalid={Boolean(messageError)}
              aria-describedby={`gift-message-help${messageError ? " gift-message-error" : ""}`}
              className="mt-4 w-full resize-y border border-line bg-ivory px-4 py-3 text-sm leading-6 text-ink placeholder:text-muted-dark focus:border-champagne"
            />
            <div className="mt-2 flex justify-between gap-4 text-[14px]">
              <span id="gift-message-help" className="text-muted-dark">حداکثر {formatNumber(GIFT_MESSAGE_MAX)} کاراکتر</span>
              <span className={messageError ? "text-error" : "text-muted-dark"}>{formatNumber(gift.message.length)}/{formatNumber(GIFT_MESSAGE_MAX)}</span>
            </div>
            {messageError ? <p id="gift-message-error" role="alert" className="mt-2 text-[14px] text-error">{messageError}</p> : null}
          </div>

          <fieldset>
            <legend className="text-[14px] font-medium text-champagne-dark">استایل کارت</legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {giftCardStyles.map((style) => {
                const isSelected = gift.cardStyle.id === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => dispatch({ type: "selectCardStyle", cardStyle: style })}
                    className={`flex items-center gap-3 border bg-ivory p-3 text-start ${isSelected ? "border-champagne bg-champagne/10" : "border-line hover:border-champagne/60"}`}
                  >
                    <span className="h-9 w-9 shrink-0 rounded-sm border border-ink/15" style={{ backgroundColor: style.value }} />
                    <span>
                      <span className="block text-[14px] text-ink">{style.name}</span>
                      <span className="mt-1 block text-[14px] text-muted-dark">{style.price ? `+ ${formatPrice(style.price)}` : "شامل"}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="preview-frame max-w-[240px]">
            <GiftCardPreview cardStyle={gift.cardStyle} recipient={gift.recipient} message={gift.message} />
          </div>
          <p className="text-muted-dark text-[15px] sm:text-base leading-[1.9]">شخصی‌سازی گیرنده یا پیام {formatPrice(GIFT_CARD_PERSONALIZATION_FEE)}. هر دو فیلد اختیاری‌اند.</p>
        </div>
      ) : (
        <p className="empty-state mt-6 p-5 text-muted-dark text-[15px] sm:text-base leading-[1.9]">کارت هدیه اضافه نخواهد شد. هر زمان خواستید می‌توانید آن را فعال کنید.</p>
      )}
    </div>
  );
}
