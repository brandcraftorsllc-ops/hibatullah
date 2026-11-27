import { Fragment } from 'react';

const PROPHET_BLESSING = 'ﷺ';

export default function IslamicText({ text }) {
  const parts = String(text ?? '').split(PROPHET_BLESSING);

  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 && (
        <span className="islamic-symbol" lang="ar" dir="rtl">
          {PROPHET_BLESSING}
        </span>
      )}
    </Fragment>
  ));
}
