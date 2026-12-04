'use client';

import { useState } from 'react';
import { PHONE_MAIN, PHONE_MAIN_TEL } from '../lib/data';

export default function ApplyForm() {
  const [guardian, setGuardian] = useState('');
  const [mobile, setMobile] = useState('');
  const [student, setStudent] = useState('');
  const [sclass, setSclass] = useState('');
  const [comment, setComment] = useState('');
  const [invalid, setInvalid] = useState({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const mob = mobile.replace(/[\s-]/g, '').trim();
    const bad = {};
    if (!guardian.trim()) bad.guardian = true;
    if (!/^01[3-9]\d{8}$/.test(mob)) bad.mobile = true;
    if (!student.trim()) bad.student = true;
    if (!sclass.trim()) bad.sclass = true;
    setInvalid(bad);
    if (Object.keys(bad).length > 0) return;
    const lines = [
      'ভর্তির আবেদন — লালমোহন হা-মীম রেসিডেন্সিয়াল স্কুল এন্ড কলেজ',
      `অভিভাবকের নাম: ${guardian.trim()}`,
      `মোবাইল: ${mob}`,
      `শিক্ষার্থীর নাম: ${student.trim()}`,
      `শ্রেণি: ${sclass.trim()}`,
    ];
    if (comment.trim()) lines.push(`মন্তব্য: ${comment.trim()}`);
    const url = `https://wa.me/8801736274180?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank');
    setSent(true);
    setGuardian('');
    setMobile('');
    setStudent('');
    setSclass('');
    setComment('');
  };

  const clearInvalid = (key) => {
    if (invalid[key]) setInvalid((prev) => ({ ...prev, [key]: false }));
  };

  return (
    <>
      <form className="apply-form" id="leadForm" noValidate onSubmit={onSubmit}>
        <div className={`field${invalid.guardian ? ' invalid' : ''}`}>
          <label htmlFor="guardian">
            অভিভাবকের নাম <span className="req">*</span>
          </label>
          <input
            type="text"
            id="guardian"
            value={guardian}
            onChange={(e) => {
              setGuardian(e.target.value);
              clearInvalid('guardian');
            }}
            placeholder="অভিভাবকের নাম লিখুন"
            autoComplete="name"
          />
          <span className="err">অভিভাবকের নাম লিখুন।</span>
        </div>
        <div className={`field${invalid.mobile ? ' invalid' : ''}`}>
          <label htmlFor="mobile">
            মোবাইল নম্বর <span className="req">*</span>
          </label>
          <input
            type="tel"
            id="mobile"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              clearInvalid('mobile');
            }}
            placeholder="যেমন: 01712-345678"
            autoComplete="tel"
            inputMode="numeric"
          />
          <span className="err">সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (01 দিয়ে শুরু)।</span>
        </div>
        <div className={`field${invalid.student ? ' invalid' : ''}`}>
          <label htmlFor="student">
            শিক্ষার্থীর নাম <span className="req">*</span>
          </label>
          <input
            type="text"
            id="student"
            value={student}
            onChange={(e) => {
              setStudent(e.target.value);
              clearInvalid('student');
            }}
            placeholder="শিক্ষার্থীর নাম লিখুন"
          />
          <span className="err">শিক্ষার্থীর নাম লিখুন।</span>
        </div>
        <div className={`field${invalid.sclass ? ' invalid' : ''}`}>
          <label htmlFor="sclass">
            শ্রেণি <span className="req">*</span>
          </label>
          <input
            type="text"
            id="sclass"
            value={sclass}
            onChange={(e) => {
              setSclass(e.target.value);
              clearInvalid('sclass');
            }}
            placeholder="যেমন: ৬ষ্ঠ শ্রেণি"
          />
          <span className="err">শ্রেণি লিখুন।</span>
        </div>
        <div className="field">
          <label htmlFor="comment">মন্তব্য (ঐচ্ছিক)</label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="কিছু জানতে চাইলে লিখুন"
          />
        </div>
        <button type="submit" className="btn-submit">
          WhatsApp-এ পাঠান
        </button>
        <div className={`form-success${sent ? ' show' : ''}`}>
          ধন্যবাদ! WhatsApp-এ আপনার তথ্য পাঠানো হয়েছে — শীঘ্রই আমরা কল দেবো।
        </div>
      </form>
      <div className="apply-alt">
        <p>অথবা সরাসরি কল করুন</p>
        <a className="btn btn-red" href={`tel:${PHONE_MAIN_TEL}`}>
          📞 সরাসরি কল করুন: {PHONE_MAIN}
        </a>
      </div>
    </>
  );
}
