'use client';

import { useEffect, useState } from 'react';

// 年末年始のご挨拶。「あけましておめでとうございます」は年が明けてから使う言葉なので、
// 12月31日までは「良いお年を」、1月1日(シドニー時間)から新年の挨拶に切り替わる。
// 2027年1月10日を過ぎると自動的に消える。
const NEW_YEAR = Date.parse('2027-01-01T00:00:00+11:00');
const END = Date.parse('2027-01-11T00:00:00+11:00');

export default function NewYearBanner() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  if (now === null || now >= END) return null;
  return (
    <div style={{ background: '#b91c1c', color: '#ffffff', borderBottom: '2px solid #f5c542', padding: '10px 16px', textAlign: 'center', fontSize: 15, fontWeight: 700, lineHeight: 1.6 }}>
      <span aria-hidden="true">🎍 </span>
      {now < NEW_YEAR
        ? '今年もありがとうございました。良いお年をお迎えください。'
        : 'あけましておめでとうございます。2027年もAU大好きをよろしくお願いいたします。'}
    </div>
  );
}
