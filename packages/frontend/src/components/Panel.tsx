import { memo, useCallback, useRef, useState } from 'react';
import type { Ref } from 'react';
import './Panel.css';

interface PanelProps {
  title: string;
  status?: string;
  disabled: boolean;
  onClick: () => Promise<void>;
  onRetry?: (() => void) | undefined;
  triggerRef?: Ref<HTMLButtonElement>;
}

function Panel({
  title,
  status,
  disabled,
  onClick,
  onRetry,
  triggerRef,
}: PanelProps) {
  const [isLoading, setIsLoading] = useState(false);
  const submissionLock = useRef(false);

  const handleClick = useCallback(async () => {
    if (disabled || submissionLock.current) return;
    submissionLock.current = true;
    setIsLoading(true);
    try {
      await onClick();
    } finally {
      submissionLock.current = false;
      setIsLoading(false);
    }
  }, [disabled, onClick]);

  return (
    <div className="panel">
      <div className="signage">
        <picture className="signage-art" aria-hidden="true">
          <source
            media="(min-width: 992px)"
            srcSet={`${import.meta.env.BASE_URL}signage.webp`}
            type="image/webp"
          />
          <source
            media="(min-width: 992px)"
            srcSet={`${import.meta.env.BASE_URL}signage.png`}
          />
          <source
            srcSet={`${import.meta.env.BASE_URL}signage-phone.webp`}
            type="image/webp"
          />
          <img
            className="signage-image"
            src={`${import.meta.env.BASE_URL}signage-phone.png`}
            alt=""
            width="300"
            height="419"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <div className="signage-content">
          <h1 className="panel-title">{title}</h1>
          {status ? (
            <p className="panel-status" aria-live="polite">
              {status}
            </p>
          ) : null}
        </div>
      </div>
      <div className="button-container">
        <button
          ref={triggerRef}
          type="button"
          className={`button${disabled ? ' disabled' : ''}`}
          onClick={() => {
            void handleClick();
          }}
          disabled={disabled || isLoading}
          aria-busy={isLoading}
        >
          <span className={`button-label${disabled ? ' disabled' : ''}`}>
            {isLoading ? 'Attesting…' : 'Attest'}
          </span>
        </button>
        {onRetry ? (
          <button type="button" className="panel-retry" onClick={onRetry}>
            Retry
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default memo(Panel);
