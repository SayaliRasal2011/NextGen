import{c as E,r as d,j as e,X as O,P as L,R as W}from"./index-BGEseArt.js";import{T as U,A as h}from"./api-C9yjoedV.js";import{S as H}from"./save-DmwZK10f.js";import{S as Y}from"./search-BRgZUFkb.js";import{D as q}from"./download-CPlgAkBg.js";/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R={name:"printer",size:24,node:[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]};R.node;const G=E(R);/**
 * @license lucide-react v1.69.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C={name:"square-pen",size:24,node:[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],aliases:["pen-box","edit","pen-square"]};C.node;const _=E(C),y={receiptDate:new Date().toISOString().slice(0,10),receivedFrom:"",contactNumber:"",address:"",amountReceived:"",amountInWords:"",paymentMode:"Cash",transactionNumber:"",paymentDescription:"",authorizedSignature:""};function Z(){const[S,T]=d.useState([]),[a,m]=d.useState({...y}),[c,g]=d.useState(null),[x,b]=d.useState(!1),[D,z]=d.useState(""),[P,j]=d.useState(!1),k={"Content-Type":"application/json"},f=async()=>{try{j(!0);const t=await fetch(`${h}/api/payment-receipts`),s=await t.json();if(!t.ok)throw new Error(s.message||"Unable to load receipts");T(Array.isArray(s)?s:s.receipts||[])}catch(t){alert(t.message)}finally{j(!1)}};d.useEffect(()=>{f()},[]);const o=(t,s)=>{m(l=>({...l,[t]:s}))},v=()=>{m({...y}),g(null),b(!1)},I=async t=>{if(t.preventDefault(),!a.receivedFrom.trim()){alert("Please enter customer name.");return}const s=Number(a.amountReceived);if(String(a.amountReceived).trim()===""||!Number.isFinite(s)||s<=0){alert("Please enter a valid amount.");return}try{const l=c?`${h}/api/payment-receipts/${c}`:`${h}/api/payment-receipts`,p={receiptDate:a.receiptDate,receivedFrom:a.receivedFrom.trim(),contactNumber:a.contactNumber,address:a.address,amountReceived:s,amountInWords:a.amountInWords,paymentMode:a.paymentMode,transactionNumber:a.transactionNumber,paymentDescription:a.paymentDescription,authorizedSignature:a.authorizedSignature};console.log("Payment Receipt Payload:",p);const n=await fetch(l,{method:c?"PUT":"POST",headers:k,body:JSON.stringify(p)}),N=await n.json();if(!n.ok)throw new Error(N.message||"Unable to save receipt");alert(c?"Receipt updated successfully.":"Receipt saved successfully."),v(),await f()}catch(l){alert(l.message)}},F=t=>{m({receiptDate:t.receiptDate?new Date(t.receiptDate).toISOString().slice(0,10):"",receivedFrom:t.receivedFrom||"",contactNumber:t.contactNumber||"",address:t.address||"",amountReceived:t.amountReceived??"",amountInWords:t.amountInWords||"",paymentMode:t.paymentMode||"Cash",transactionNumber:t.transactionNumber||"",paymentDescription:t.paymentDescription||"",authorizedSignature:t.authorizedSignature||""}),g(t._id),b(!0),window.scrollTo({top:0,behavior:"smooth"})},B=async t=>{if(window.confirm("Are you sure you want to delete this receipt?"))try{const s=await fetch(`${h}/api/payment-receipts/${t}`,{method:"DELETE"}),l=await s.json();if(!s.ok)throw new Error(l.message||"Delete failed");alert("Receipt deleted successfully."),await f()}catch(s){alert(s.message)}},w=t=>{const s=window.open("","_blank");if(!s){alert("Please allow pop-ups to print the receipt.");return}const l=`${window.location.origin}/logo.png`,p=u=>u?new Date(u).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"-",n=u=>String(u??"").replace(/[&<>"']/g,$=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[$]),N=Number(t.amountReceived||0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});s.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt - ${n(t.receiptNumber)}</title>

        <style>
          * {
            box-sizing: border-box;
          }

          @page {
            size: A4 landscape;
            margin: 8mm;
          }

          html,
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            color: #17191D;
            background: #ffffff;
          }

          .receipt {
            width: 281mm;
            height: 194mm;
            min-height: 194mm;
            position: relative;
            overflow: hidden;
            border: 1px solid #9A5838;
            background: #ffffff;
            display: flex;
            flex-direction: column;
          }

          /* COMPANY HEADER */

          .header {
            min-height: 42mm;
            padding: 10px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            background: #17191D;
            border-bottom: 4px solid #D6B36A;
            position: relative;
            overflow: hidden;
          }

          .header::after {
            content: "";
            position: absolute;
            right: -30px;
            top: -65px;
            width: 310px;
            height: 190px;
            background: #9A5838;
            opacity: 0.45;
            transform: skewX(-35deg);
            z-index: 0;
          }

          .header::before {
            content: "";
            position: absolute;
            right: 85px;
            top: -65px;
            width: 65px;
            height: 190px;
            background: #D6B36A;
            opacity: 0.35;
            transform: skewX(-35deg);
            z-index: 0;
          }

          .brand {
            display: flex;
            align-items: center;
            gap: 18px;
            position: relative;
            z-index: 2;
          }

          .company-logo {
            width: 105px;
            height: 90px;
            object-fit: contain;
            border-radius: 6px;
            background: #17191D;
          }

          .company-name {
            font-size: 27px;
            line-height: 1.1;
            font-weight: 900;
            letter-spacing: 1.5px;
            color: #D6B36A;
          }

          .company-subtitle {
            margin-top: 6px;
            font-size: 14px;
            color: #F4EBDD;
            font-style: italic;
          }

          .header-right {
            width: 255px;
            padding: 10px 12px;
            color: #F4EBDD;
            position: relative;
            z-index: 2;
            text-align: right;
            font-size: 12px;
            line-height: 1.8;
          }

          .header-right strong {
            color: #D6B36A;
            font-size: 15px;
            letter-spacing: 1px;
          }

          /* RECEIPT TITLE */

          .title-row {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 13px 22px 10px;
          }

          .title-line {
            flex: 1;
            height: 2px;
            background: #9A5838;
          }

          .receipt-title {
            background: #17191D;
            color: #D6B36A;
            border: 2px solid #D6B36A;
            padding: 9px 42px;
            border-radius: 9px;
            font-size: 27px;
            font-weight: 900;
            letter-spacing: 2px;
            text-align: center;
            white-space: nowrap;
          }

          /* RECEIPT NUMBER AND DATE */

          .meta {
            display: flex;
            gap: 15px;
            margin: 8px 24px 12px;
            font-size: 15px;
            align-items: center;
            color: #17191D;
          }

          .meta-item {
            display: flex;
            gap: 5px;
            align-items: center;
          }

          .meta-label {
            font-weight: 800;
            color: #9A5838;
            min-width: auto;
          }

          .meta-value {
            font-weight: 600;
          }

          /* DETAILS TABLE */

          .details {
            width: calc(100% - 48px);
            margin: 0 24px;
            border-collapse: collapse;
            font-size: 14px;
            position: relative;
            z-index: 1;
          }

          .details td {
            border: 1px solid #B69A73;
            padding: 8px 11px;
            height: 32px;
          }

          .details td:first-child {
            width: 28%;
            font-weight: 700;
            color: #17191D;
            background: #F4EBDD;
          }

          .details td:last-child {
            width: 72%;
            color: #252525;
          }

          /* AMOUNT HIGHLIGHT */

          .amount-row td {
            background: #E9D7AE !important;
            color: #17191D !important;
            font-weight: 800;
            padding-top: 11px;
            padding-bottom: 11px;
          }

          .amount-value {
            font-size: 23px;
            font-weight: 900;
            color: #17191D;
          }

          .amount-words {
            font-size: 13px;
            font-weight: 600;
            margin-left: 18px;
          }

          /* MESSAGE */

          .message {
            margin: 13px 24px 8px;
            font-size: 13px;
            line-height: 1.6;
            color: #38332C;
          }

          /* SIGNATURE */

          .signature-area {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin: 12px 24px 15px;
            min-height: 48px;
          }

          .thanks {
            font-size: 18px;
            font-weight: 800;
            color: #9A5838;
          }

          .signature {
            width: 230px;
            text-align: center;
            color: #9A5838;
          }

          .signature-name {
            min-height: 23px;
            font-size: 14px;
            font-weight: 700;
            margin-bottom: 3px;
          }

          .signature-line {
            border-top: 1px solid #9A5838;
            padding-top: 5px;
            font-size: 12px;
            color: #222222;
          }

          /* FOOTER */

          .footer {
            min-height: 28mm;
            margin-top: auto;
            padding: 12px 24px;
            background: #17191D;
            color: #F4EBDD;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            position: relative;
            overflow: hidden;
            border-top: 4px solid #D6B36A;
          }

          .footer::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 4px;
            background: #9A5838;
          }

          .footer-left {
            font-size: 12px;
            line-height: 1.6;
            max-width: 42%;
          }

          .footer-left strong {
            color: #D6B36A;
            font-size: 14px;
          }

          .footer-middle {
            font-size: 12px;
            text-align: center;
            border-left: 1px solid #D6B36A;
            border-right: 1px solid #D6B36A;
            padding: 5px 18px;
          }

          .footer-right {
            font-size: 17px;
            font-style: italic;
            font-weight: 700;
            text-align: right;
            color: #D6B36A;
          }

          /* PRINT SETTINGS */

          @media print {
            html,
            body {
              width: 100%;
              height: 100%;
              margin: 0;
              padding: 0;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            .receipt {
              width: 281mm;
              height: 194mm;
              min-height: 194mm;
              page-break-inside: avoid;
              break-inside: avoid;
            }

            .header,
            .footer,
            .receipt-title,
            .amount-row td {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
          }
        </style>
      </head>

      <body>
        <div class="receipt">

          <!-- COMPANY HEADER -->
          <div class="header">

            <div class="brand">
              <img
                class="company-logo"
                src="${n(l)}"
                alt="Shreya Construction Logo"
              />

              <div>
                <div class="company-name">
                  SHREYA CONSTRUCTION
                </div>

                <div class="company-subtitle">
                  We Value Your Investment
                </div>
              </div>
            </div>

            <div class="header-right">
              <strong>PAYMENT ACKNOWLEDGEMENT</strong>
              <br />
              Official Payment Receipt
              <br />
              Thank you for your payment
            </div>

          </div>

          <!-- RECEIPT TITLE -->
          <div class="title-row">
            <div class="title-line"></div>

            <div class="receipt-title">
              PAYMENT RECEIPT
            </div>

            <div class="title-line"></div>
          </div>

          <!-- RECEIPT NUMBER AND DATE -->
          <div class="meta">

            <div class="meta-item">
              <span class="meta-label">Receipt No. -</span>

              <span class="meta-value">
                ${n(t.receiptNumber||"-")}
              </span>
            </div>

            <div class="meta-item">
              <span class="meta-label">Date -</span>

              <span class="meta-value">
                ${n(p(t.receiptDate))}
              </span>
            </div>

          </div>

          <!-- PAYMENT DETAILS -->
          <table class="details">

            <tr>
              <td>Customer Name</td>
              <td>${n(t.receivedFrom||"-")}</td>
            </tr>

            <tr>
              <td>Contact Number</td>
              <td>${n(t.contactNumber||"-")}</td>
            </tr>

            <tr>
              <td>Address</td>
              <td>${n(t.address||"-")}</td>
            </tr>

            <tr>
              <td>Payment Description</td>
              <td>${n(t.paymentDescription||"-")}</td>
            </tr>

            <tr class="amount-row">
              <td>Amount Received</td>
              <td>
                <span class="amount-value">₹ ${N} /-</span>

                <span class="amount-words">
                  (${n(t.amountInWords||"Amount in words not provided")})
                </span>
              </td>
            </tr>

            <tr>
              <td>Payment Mode</td>
              <td>${n(t.paymentMode||"-")}</td>
            </tr>

            <tr>
              <td>Transaction Ref. No.</td>
              <td>${n(t.transactionNumber||"-")}</td>
            </tr>

            <tr>
              <td>Payment Date</td>
              <td>${n(p(t.receiptDate))}</td>
            </tr>

          </table>

          <!-- MESSAGE -->
          <div class="message">
            We sincerely appreciate your payment and continued support.
            <br />
            For any further assistance, please feel free to contact us.
          </div>

          <!-- SIGNATURE -->
          <div class="signature-area">

            <div class="thanks">
              Thank you for choosing SHREYA CONSTRUCTION.
            </div>

            <div class="signature">

              <div class="signature-name">
                ${n(t.authorizedSignature||"")}
              </div>

              <div class="signature-line">
                Authorized Signatory
              </div>

            </div>

          </div>

          <!-- FOOTER -->
          <div class="footer">

            <div class="footer-left">
              <strong>SHREYA CONSTRUCTION</strong>
              <br />
              We Value Your Investment
              <br />
              Payment Receipt
            </div>

            <div class="footer-middle">
              CONSTRUCTION &nbsp; | &nbsp; MANAGEMENT
            </div>

            <div class="footer-right">
              Thank you for your trust...
            </div>

          </div>

        </div>

        <script>
          window.onload = function () {
            const logo = document.querySelector(".company-logo");

            const printWhenReady = function () {
              setTimeout(function () {
                window.print();
              }, 500);
            };

            if (logo && !logo.complete) {
              logo.onload = printWhenReady;
              logo.onerror = printWhenReady;
            } else {
              printWhenReady();
            }
          };
        <\/script>

      </body>
      </html>
    `),s.document.close()},M=t=>{w(t)},A=S.filter(t=>[t.receiptNumber,t.receivedFrom,t.contactNumber].join(" ").toLowerCase().includes(D.toLowerCase())),i="w-full border border-[#D6B36A]/50 rounded-lg px-3 py-2.5 outline-none focus:border-[#9A5838] focus:ring-2 focus:ring-[#D6B36A]/20 bg-white text-[#17191D] text-sm",r="block text-xs font-bold text-[#17191D] mb-1.5";return e.jsx("div",{className:"min-h-screen bg-[#F4EBDD] p-4 md:p-7",children:e.jsxs("div",{className:"max-w-7xl mx-auto",children:[e.jsxs("div",{className:"flex flex-wrap justify-between items-center gap-4 mb-7",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs font-bold tracking-[2px] text-[#9A5838]",children:"PAYMENT MANAGEMENT"}),e.jsx("h1",{className:"text-2xl md:text-3xl font-extrabold text-[#17191D] mt-2",children:"Payment Receipts"}),e.jsx("p",{className:"text-sm text-[#6D6255] mt-1",children:"Create and manage independent payment receipts."})]}),e.jsxs("button",{onClick:()=>{x?v():(m({...y}),g(null),b(!0))},className:"flex items-center gap-2 bg-[#17191D] hover:bg-[#9A5838] text-[#D6B36A] border border-[#D6B36A] px-5 py-3 rounded-xl font-bold text-sm transition",children:[x?e.jsx(O,{size:18}):e.jsx(L,{size:18}),x?"Close Form":"Create Receipt"]})]}),x&&e.jsxs("form",{onSubmit:I,className:"bg-white border border-[#D6B36A]/50 rounded-2xl p-5 md:p-7 mb-7 shadow-sm",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-6",children:[e.jsx(W,{className:"text-[#9A5838]"}),e.jsx("h2",{className:"font-extrabold text-lg text-[#17191D]",children:c?"Edit Payment Receipt":"New Payment Receipt"})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",children:[e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Receipt Date *"}),e.jsx("input",{type:"date",className:i,value:a.receiptDate,onChange:t=>o("receiptDate",t.target.value),required:!0})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Received From / Customer Name *"}),e.jsx("input",{className:i,value:a.receivedFrom,onChange:t=>o("receivedFrom",t.target.value),placeholder:"Enter customer name",required:!0})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Contact Number"}),e.jsx("input",{type:"tel",className:i,value:a.contactNumber,onChange:t=>o("contactNumber",t.target.value),placeholder:"Enter contact number"})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Amount Received (₹) *"}),e.jsx("input",{type:"number",min:"0.01",step:"0.01",className:i,value:a.amountReceived,onChange:t=>o("amountReceived",t.target.value),placeholder:"Enter amount",required:!0})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Amount in Words"}),e.jsx("input",{className:i,value:a.amountInWords,onChange:t=>o("amountInWords",t.target.value),placeholder:"Amount in words"})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Payment Mode *"}),e.jsxs("select",{className:i,value:a.paymentMode,onChange:t=>o("paymentMode",t.target.value),children:[e.jsx("option",{value:"Cash",children:"Cash"}),e.jsx("option",{value:"UPI",children:"UPI"}),e.jsx("option",{value:"Bank Transfer",children:"Bank Transfer"}),e.jsx("option",{value:"Cheque",children:"Cheque"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Transaction / Cheque Number"}),e.jsx("input",{className:i,value:a.transactionNumber,onChange:t=>o("transactionNumber",t.target.value),placeholder:"Enter transaction number"})]}),e.jsxs("div",{children:[e.jsx("label",{className:r,children:"Authorized Signature / Name"}),e.jsx("input",{className:i,value:a.authorizedSignature,onChange:t=>o("authorizedSignature",t.target.value),placeholder:"Authorized person"})]}),e.jsxs("div",{className:"md:col-span-2 lg:col-span-3",children:[e.jsx("label",{className:r,children:"Address"}),e.jsx("textarea",{className:i,rows:"2",value:a.address,onChange:t=>o("address",t.target.value),placeholder:"Enter customer address"})]}),e.jsxs("div",{className:"md:col-span-2 lg:col-span-3",children:[e.jsx("label",{className:r,children:"Payment Description"}),e.jsx("textarea",{className:i,rows:"3",value:a.paymentDescription,onChange:t=>o("paymentDescription",t.target.value),placeholder:"Enter payment details or description"})]})]}),e.jsxs("div",{className:"flex flex-wrap justify-end gap-3 mt-7",children:[e.jsx("button",{type:"button",onClick:v,className:"px-5 py-2.5 rounded-lg border border-[#9A5838]/50 text-[#6D6255] hover:bg-[#F4EBDD] text-sm font-bold transition",children:"Cancel"}),e.jsxs("button",{type:"submit",className:"flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#17191D] hover:bg-[#9A5838] border border-[#D6B36A] text-[#D6B36A] text-sm font-bold transition",children:[e.jsx(H,{size:17}),c?"Update Receipt":"Save Receipt"]})]})]}),e.jsxs("div",{className:"bg-white border border-[#D6B36A]/50 rounded-2xl p-5 shadow-sm",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 mb-5",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"font-extrabold text-lg text-[#17191D]",children:"Receipt History"}),e.jsx("p",{className:"text-xs text-[#6D6255] mt-1",children:"All independently saved payment receipts"})]}),e.jsxs("div",{className:"relative w-full md:w-72",children:[e.jsx(Y,{size:17,className:"absolute left-3 top-3 text-[#9A5838]"}),e.jsx("input",{className:`${i} pl-10`,value:D,onChange:t=>z(t.target.value),placeholder:"Search receipt or customer..."})]})]}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full min-w-[850px] text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-[#17191D] text-[#D6B36A] text-left",children:[e.jsx("th",{className:"p-3",children:"Receipt No."}),e.jsx("th",{className:"p-3",children:"Date"}),e.jsx("th",{className:"p-3",children:"Received From"}),e.jsx("th",{className:"p-3",children:"Payment Mode"}),e.jsx("th",{className:"p-3 text-right",children:"Amount"}),e.jsx("th",{className:"p-3 text-center",children:"Actions"})]})}),e.jsx("tbody",{children:P?e.jsx("tr",{children:e.jsx("td",{colSpan:"6",className:"p-8 text-center text-[#6D6255]",children:"Loading receipts..."})}):A.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:"6",className:"p-10 text-center text-[#9A8D7D]",children:"No payment receipts found."})}):A.map(t=>e.jsxs("tr",{className:"border-b border-[#E9DDC8] hover:bg-[#F4EBDD]/60",children:[e.jsx("td",{className:"p-3 font-bold text-[#9A5838]",children:t.receiptNumber}),e.jsx("td",{className:"p-3 text-[#38332C]",children:t.receiptDate?new Date(t.receiptDate).toLocaleDateString("en-IN"):"-"}),e.jsx("td",{className:"p-3 font-semibold text-[#17191D]",children:t.receivedFrom}),e.jsx("td",{className:"p-3 text-[#38332C]",children:t.paymentMode}),e.jsxs("td",{className:"p-3 text-right font-extrabold text-[#17191D]",children:["₹ ",Number(t.amountReceived||0).toLocaleString("en-IN")]}),e.jsx("td",{className:"p-3",children:e.jsxs("div",{className:"flex justify-center gap-2",children:[e.jsx("button",{type:"button",title:"Edit",onClick:()=>F(t),className:"p-2 rounded-lg bg-[#F4EBDD] text-[#9A5838] hover:bg-[#E9D7AE]",children:e.jsx(_,{size:16})}),e.jsx("button",{type:"button",title:"Print",onClick:()=>w(t),className:"p-2 rounded-lg bg-[#E9D7AE] text-[#17191D] hover:bg-[#D6B36A]",children:e.jsx(G,{size:16})}),e.jsx("button",{type:"button",title:"Download PDF",onClick:()=>M(t),className:"p-2 rounded-lg bg-[#F4EBDD] text-[#9A5838] hover:bg-[#E9D7AE]",children:e.jsx(q,{size:16})}),e.jsx("button",{type:"button",title:"Delete",onClick:()=>B(t._id),className:"p-2 rounded-lg bg-[#FCE8E5] text-[#A52A2A] hover:bg-[#F5D0C9]",children:e.jsx(U,{size:16})})]})})]},t._id))})]})})]})]})})}export{Z as default};
