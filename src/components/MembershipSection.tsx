import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Camera,
  Check,
  Copy,
  FileCheck2,
  Printer,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { GDWA_METADATA } from '../data/portalData';
import type { MembershipApplication } from '../hooks/usePortalState';

interface MembershipSectionProps {
  applications: MembershipApplication[];
  onSubmitApplication: (
    app: Omit<MembershipApplication, 'id' | 'referenceNo' | 'submittedAt'>,
  ) => MembershipApplication;
}

export function MembershipSection({
  applications,
  onSubmitApplication,
}: MembershipSectionProps) {
  const [membershipType, setMembershipType] = useState<'Life Member' | 'Yearly Member'>(
    'Life Member',
  );
  const [applicantName, setApplicantName] = useState('');
  const [fatherOrHusbandName, setFatherOrHusbandName] = useState('');
  const [gulshanAddress, setGulshanAddress] = useState('');
  const [sameAddress, setSameAddress] = useState(true);
  const [correspondenceAddress, setCorrespondenceAddress] = useState('');
  const [dob, setDob] = useState('');
  const [occupation, setOccupation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pan, setPan] = useState('');
  const [idProofType, setIdProofType] = useState('Aadhaar Card');
  const [idProofFileName, setIdProofFileName] = useState('');
  const [ownershipProofType, setOwnershipProofType] = useState('Possession Letter');
  const [ownershipProofFileName, setOwnershipProofFileName] = useState('');
  const [paymentMode, setPaymentMode] = useState<'UPI / Scan & Pay' | 'Cheque / DD' | 'Cash'>(
    'UPI / Scan & Pay',
  );
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentDate, setPaymentDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [place, setPlace] = useState('Noida');
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submittedApp, setSubmittedApp] = useState<MembershipApplication | null>(null);

  const feeAmount =
    membershipType === 'Life Member'
      ? GDWA_METADATA.membershipFees.life
      : GDWA_METADATA.membershipFees.yearly;

  const upiUri = `upi://pay?pa=${encodeURIComponent(GDWA_METADATA.upiId)}&pn=${encodeURIComponent(
    GDWA_METADATA.upiPayeeName,
  )}&am=${feeAmount}&cu=INR&tn=${encodeURIComponent(
    `GDWA ${membershipType} ${gulshanAddress || 'Flat'}`,
  )}`;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(GDWA_METADATA.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!declarationAccepted) return;
    const created = onSubmitApplication({
      membershipType,
      feeAmount,
      applicantName: applicantName.trim(),
      fatherOrHusbandName: fatherOrHusbandName.trim(),
      gulshanAddress: gulshanAddress.trim().toUpperCase(),
      correspondenceAddress: (sameAddress ? gulshanAddress : correspondenceAddress).trim(),
      dob,
      occupation: occupation.trim(),
      phone: phone.trim(),
      email: email.trim(),
      pan: pan.trim().toUpperCase(),
      idProofType,
      idProofFileName: idProofFileName || 'Attached offline',
      ownershipProofType,
      ownershipProofFileName: ownershipProofFileName || 'Attached offline',
      paymentMode,
      paymentReference: paymentReference.trim() || 'Pending verification',
      paymentDate,
      place: place.trim() || 'Noida',
      declarationAccepted,
      photoDataUrl,
    });
    setSubmittedApp(created);
  };

  return (
    <div className="space-y-14">
      {/* Obsidian Transparent-Nav Header */}
      <section className="relative overflow-hidden bg-[#0E0D0C] pb-14 pt-32 text-white print:hidden">
        <img
          src="/images/banner-2.webp"
          alt="GDWA Membership"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-[#0E0D0C]" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FB9186]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Societies Registration Act, 1960 · Reg. {GDWA_METADATA.registrationNo}
            </p>
            <h1 className="font-serif text-3xl font-normal uppercase tracking-[0.14em] sm:text-4xl">
              Membership Form
            </h1>
            <p className="text-xs text-white/60">
              {GDWA_METADATA.associationName} ({GDWA_METADATA.associationHindi}) ·{' '}
              {GDWA_METADATA.email}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:bg-white hover:text-[#0E0D0C]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Official Form
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Submitted Confirmation Banner */}
        {submittedApp && (
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-5 text-xs text-emerald-950 sm:flex-row sm:items-center print:hidden">
            <div className="space-y-1">
              <p className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-emerald-800">
                <FileCheck2 className="h-4 w-4" />
                Application Recorded · {submittedApp.referenceNo}
              </p>
              <p>
                {submittedApp.applicantName} ({submittedApp.gulshanAddress}) —{' '}
                {submittedApp.membershipType} (₹{submittedApp.feeAmount.toLocaleString('en-IN')}).
                Submit signed print & proof copies to GDWA Office ({GDWA_METADATA.registeredOffice})
                or email {GDWA_METADATA.email}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="shrink-0 rounded-full bg-[#16362E] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white"
            >
              Print Copy
            </button>
          </div>
        )}

        {/* Main Form Surface */}
        <form
          onSubmit={handleSubmit}
          className="space-y-10 rounded-3xl border border-black/[0.07] bg-white p-6 shadow-[0_16px_48px_rgba(0,0,0,0.04)] sm:p-10 print:border-0 print:p-0 print:shadow-none"
        >
          {/* Official Addressee + Photo Box */}
          <div className="flex flex-col justify-between gap-6 border-b border-black/[0.08] pb-8 sm:flex-row sm:items-start">
            <div className="space-y-1.5 text-xs text-[#57534E]">
              <p className="font-serif text-lg text-[#171615]">{GDWA_METADATA.associationName}</p>
              <p className="text-[11px] text-[#7A746E]">{GDWA_METADATA.associationHindi}</p>
              <p className="pt-2 font-medium text-[#171615]">
                To: The President, {GDWA_METADATA.presidentOfficeAddress}
              </p>
              <p>Subject: Membership of Gulshan Dynasty Welfare Society</p>
              <p className="text-[11px] text-[#7A746E]">
                Regd. Office: {GDWA_METADATA.registeredOffice} · Email: {GDWA_METADATA.email}
              </p>
            </div>

            {/* Minimal Applicant Photograph Upload */}
            <label className="group flex h-28 w-24 shrink-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-black/20 bg-[#FAF9F7] text-center transition hover:border-[#C86D62]">
              {photoDataUrl ? (
                <img
                  src={photoDataUrl}
                  alt="Applicant"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="space-y-1 px-2 text-[#7A746E]">
                  <Camera className="mx-auto h-4 w-4" />
                  <span className="block text-[10px] uppercase tracking-wider">Photo</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* 1. Membership Category */}
          <div className="space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
              01 · Membership Category
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    type: 'Life Member' as const,
                    fee: '₹10,000',
                    note: 'One-time fee for life',
                  },
                  {
                    type: 'Yearly Member' as const,
                    fee: '₹1,000',
                    note: 'Annual membership fee',
                  },
                ] as const
              ).map((tier) => {
                const active = membershipType === tier.type;
                return (
                  <button
                    key={tier.type}
                    type="button"
                    onClick={() => setMembershipType(tier.type)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#0E0D0C] bg-[#0E0D0C] text-white'
                        : 'border-black/[0.08] bg-[#FAF9F7] text-[#171615] hover:border-black/20'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-base">{tier.type}</p>
                      <p className={`text-xs ${active ? 'text-white/65' : 'text-[#7A746E]'}`}>
                        {tier.note}
                      </p>
                    </div>
                    <span
                      className={`font-serif text-lg ${
                        active ? 'text-[#FB9186]' : 'text-[#171615]'
                      }`}
                    >
                      {tier.fee}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Applicant Particulars */}
          <div className="space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
              02 · Owner Particulars
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Name of the Applicant (Owner) *
                </label>
                <input
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Full legal name"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Father / Husband’s Name *
                </label>
                <input
                  required
                  value={fatherOrHusbandName}
                  onChange={(e) => setFatherOrHusbandName(e.target.value)}
                  placeholder="Father or spouse name"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Address in Gulshan Dynasty *
                </label>
                <input
                  required
                  value={gulshanAddress}
                  onChange={(e) => setGulshanAddress(e.target.value)}
                  placeholder="e.g. A-2402, Gulshan Dynasty, Sec 144, Noida"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-[11px] font-medium text-[#57534E]">
                    Correspondence Address
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-[10px] text-[#7A746E]">
                    <input
                      type="checkbox"
                      checked={sameAddress}
                      onChange={(e) => setSameAddress(e.target.checked)}
                    />
                    Same as above
                  </label>
                </div>
                <input
                  disabled={sameAddress}
                  value={sameAddress ? gulshanAddress : correspondenceAddress}
                  onChange={(e) => setCorrespondenceAddress(e.target.value)}
                  placeholder="Alternate mailing address"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs disabled:opacity-60 focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Date of Birth *
                </label>
                <input
                  required
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Occupation *
                </label>
                <input
                  required
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  placeholder="e.g. Business / Salaried / Professional"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Phone No. *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  Email ID *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                  PAN Number *
                </label>
                <input
                  required
                  maxLength={10}
                  value={pan}
                  onChange={(e) => setPan(e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs uppercase tracking-wider focus:border-black/30 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#57534E]">Place</label>
                <input
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-[#FAF9F7] px-3.5 py-2.5 text-xs focus:border-black/30 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. Supporting Documents */}
          <div className="space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
              03 · Proof Attachments
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-black/[0.07] bg-[#FAF9F7] p-4">
                <label className="block text-[11px] font-medium text-[#171615]">
                  (i) Proof of Identity
                </label>
                <select
                  value={idProofType}
                  onChange={(e) => setIdProofType(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs focus:outline-none"
                >
                  <option value="Aadhaar Card">Aadhaar Card</option>
                  <option value="Passport">Passport</option>
                  <option value="Driving Licence">Driving Licence</option>
                  <option value="Voter ID">Voter ID</option>
                </select>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#57534E] hover:text-[#171615]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{idProofFileName || 'Select file (optional)'}</span>
                  <input
                    type="file"
                    onChange={(e) => setIdProofFileName(e.target.files?.[0]?.name ?? '')}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-2 rounded-2xl border border-black/[0.07] bg-[#FAF9F7] p-4">
                <label className="block text-[11px] font-medium text-[#171615]">
                  (ii) Ownership Proof
                </label>
                <select
                  value={ownershipProofType}
                  onChange={(e) => setOwnershipProofType(e.target.value)}
                  className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-xs focus:outline-none"
                >
                  <option value="Possession Letter">Possession Letter</option>
                  <option value="Sale Deed (First 2 Pages)">Sale Deed (First 2 Pages)</option>
                </select>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#57534E] hover:text-[#171615]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{ownershipProofFileName || 'Select file (optional)'}</span>
                  <input
                    type="file"
                    onChange={(e) => setOwnershipProofFileName(e.target.files?.[0]?.name ?? '')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* 4. Fee Payment (Official ICICI UPI QR + Cheque/DD) */}
          <div className="space-y-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
              04 · Membership Fee Payment (₹{feeAmount.toLocaleString('en-IN')}/-)
            </p>

            <div className="grid grid-cols-1 gap-6 rounded-2xl border border-black/[0.08] bg-[#FAF9F7] p-5 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                <div className="flex flex-wrap gap-2">
                  {(['UPI / Scan & Pay', 'Cheque / DD', 'Cash'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        paymentMode === mode
                          ? 'bg-[#0E0D0C] text-white'
                          : 'border border-black/10 bg-white text-[#57534E]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                      {paymentMode === 'UPI / Scan & Pay'
                        ? 'UPI / UTR Transaction Ref'
                        : 'Cheque / DD / Receipt No.'}
                    </label>
                    <input
                      value={paymentReference}
                      onChange={(e) => setPaymentReference(e.target.value)}
                      placeholder="Enter UTR or Cheque No."
                      className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-[#57534E]">
                      Payment Date
                    </label>
                    <input
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      className="w-full rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-[11px] leading-relaxed text-[#57534E]">
                  <p>
                    Cheques / DD payable at Noida in favour of{' '}
                    <strong className="text-[#171615]">“{GDWA_METADATA.associationName}”</strong>.
                  </p>
                  <p>
                    For UPI payments, mention your <strong>flat number</strong> in remarks.
                  </p>
                </div>
              </div>

              {/* Official ICICI Scan & Pay QR */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-black/[0.06] bg-white p-4 text-center md:col-span-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C86D62]">
                  ICICI Bank · Scan & Pay
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-[#171615]">
                  {GDWA_METADATA.upiPayeeName}
                </p>
                <div className="my-3 rounded-xl border border-black/[0.06] bg-white p-2">
                  <QRCodeSVG value={upiUri} size={116} level="M" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] px-3 py-1 text-[10px] font-medium text-[#171615] ring-1 ring-black/[0.08] hover:bg-[#EAE6E1]"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-700" />
                      UPI Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy UPI ID
                    </>
                  )}
                </button>
                <p className="mt-1.5 break-all text-[9px] text-[#7A746E]">{GDWA_METADATA.upiId}</p>
              </div>
            </div>
          </div>

          {/* 5. Declaration (Exact 3 Clauses) */}
          <div className="space-y-3 border-t border-black/[0.08] pt-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C86D62]">
              05 · Declaration
            </p>
            <div className="space-y-2 text-xs leading-relaxed text-[#57534E]">
              <p>
                (i) I have read and unconditionally subscribe to the aims & objectives of the Society
                as detailed in the “Memorandum of Association” and agree to contribute towards
                attainment of the same, as applicable and amended from time to time.
              </p>
              <p>
                (ii) I have read and unconditionally subscribe to the “Rules of the Association”
                (Byelaws of the Society) and will abide by the same, as applicable and amended from
                time to time.
              </p>
              <p>
                (iii) I have not been convicted of an offence involving moral turpitude involving
                imprisonment.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 pt-2 text-xs font-medium text-[#171615]">
              <input
                type="checkbox"
                required
                checked={declarationAccepted}
                onChange={(e) => setDeclarationAccepted(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                I confirm the particulars above are true and request enrollment as a{' '}
                {membershipType} of Gulshan Dynasty Welfare Association (under Societies
                Registration Act, 1960).
              </span>
            </label>
          </div>

          {/* Submit */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6 print:hidden">
            <p className="text-[11px] text-[#7A746E]">
              Applications saved locally; print a signed copy for GDWA records.
            </p>
            <button
              type="submit"
              className="rounded-full bg-[#0E0D0C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2725]"
            >
              Submit Membership Application
            </button>
          </div>

          {/* Print-Only Governing Body Decision Block (from Page 2 of PDF) */}
          <div className="hidden border-t border-black pt-6 text-xs text-black print:block">
            <p className="font-semibold">Decision of the Governing Body:</p>
            <p className="mt-2 leading-loose">
              Sh. _____________________ S/o _____________________, aged _____ years, R/o
              ________________________________________, is admitted as ordinary / life member of the
              Society w.e.f. ______________ under membership No. __________ vide resolution bearing
              No. __________.
            </p>
            <div className="mt-6 flex justify-between">
              <span>Place: __________ · Date: __________</span>
              <span>( President / Secretary )</span>
            </div>
          </div>
        </form>

        {/* Recent Applications List */}
        {applications.length > 0 && (
          <div className="mt-8 space-y-3 print:hidden">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A746E]">
              Submitted Applications ({applications.length})
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="flex items-center justify-between rounded-2xl border border-black/[0.07] bg-white px-5 py-4 text-xs"
                >
                  <div>
                    <p className="font-serif text-base text-[#171615]">{app.applicantName}</p>
                    <p className="text-[#7A746E]">
                      {app.gulshanAddress} · {app.membershipType} (₹
                      {app.feeAmount.toLocaleString('en-IN')})
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-[10px] font-semibold text-[#16362E] ring-1 ring-black/[0.06]">
                    {app.referenceNo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
