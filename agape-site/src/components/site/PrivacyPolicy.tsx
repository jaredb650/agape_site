import { sections } from "./options";

const email = "privacy@agapemusic.us";
const contact = <a href={"mailto:"+email}>{email}</a>;

const topics = [
  {
    id: "visits",
    title: "Information We Collect",
    text: <>
      <h3>Correspondence</h3>
      <p>When you contact us, we receive your email address, any name and contact details you provide, and the contents of your message and attachments. This includes booking, press, partnership and privacy inquiries.</p>
      <h3>Technical information</h3>
      <p>Our hosting provider may record your IP address, browser type, requested pages, referring website and the date and time of each request.</p>
      <h3>Ticketing information</h3>
      <p>Ticket purchases take place on external platforms, including DICE, POSH and Eventbrite. These providers collect payment and contact information directly. They may provide us with attendee names, email addresses, ticket types and order status for event administration.</p>
    </>,
  },
  {
    id: "purposes",
    title: "Use of Personal Information",
    text: <p>We use personal information to operate and secure the website, investigate technical issues, respond to correspondence, evaluate booking and partnership proposals, administer admission to events and communicate changes affecting ticket holders. We may also process information to comply with applicable law or to establish, exercise or defend legal claims.</p>,
  },
  {
    id: "photos",
    title: "Event Photography and Recordings",
    text: <>
      <p>ÄGAPĒ Music may photograph or record performances and audiences at its events. Images, audio and video in which attendees are identifiable may appear in our galleries, recorded sets and promotional materials.</p>
      <p>To request review or removal of material in which you appear, contact {contact}. Please include the event date, a link to the material, the photograph number or video timestamp, and sufficient information to locate the relevant image or recording.</p>
    </>,
  },
  {
    id: "disclosure",
    title: "Disclosure to Third Parties",
    text: <>
      <p>We may provide personal information to service providers that support website hosting, email delivery, ticketing and event operations. We may also disclose information in response to a lawful request or when necessary to protect the rights or safety of attendees, artists and staff.</p>
      <p>External websites and services, including ticketing platforms, the festival website, Instagram and SoundCloud, govern their own collection and use of personal information under their respective privacy policies.</p>
    </>,
  },
  {
    id: "cookies",
    title: "Cookies and Embedded Media",
    text: <>
      <p>Our hosting provider and embedded media services may use cookies or similar browser storage technologies for security and media playback. You may restrict or delete stored data through your browser settings. These restrictions may affect certain website functions.</p>
      <p>When you select a recorded set, the website loads the YouTube player in <a href="https://support.google.com/youtube/answer/171780?hl=en">privacy-enhanced mode</a>. Your browser then connects to YouTube, which may receive your IP address, device information and playback activity. <a href="https://policies.google.com/privacy">Google’s Privacy Policy</a> describes how Google processes this information.</p>
    </>,
  },
  {
    id: "records",
    title: "Data Retention and Security",
    text: <>
      <p>Retention periods depend on the purpose of processing, the duration of any outstanding inquiry or dispute, and applicable legal and recordkeeping requirements. Event photographs and recordings may remain in our public archive after an event concludes.</p>
      <p>The website uses HTTPS to encrypt information in transit. No method of electronic transmission or storage is entirely secure. Please do not include payment card details or identity documents in unsolicited correspondence.</p>
    </>,
  },
  {
    id: "requests",
    title: "Privacy Rights and Requests",
    text: <>
      <p>Depending on applicable law, you may have the right to request access to, correction of, deletion of or a copy of your personal information. You may also have the right to object to or restrict certain processing, or to withdraw consent where processing is based on consent.</p>
      <p>Submit requests to {contact} and specify the information and action requested. We may require additional information to verify your identity or authority to act on behalf of another individual. Requests concerning information held independently by a ticketing provider should be directed to that provider.</p>
    </>,
  },
  {
    id: "updates",
    title: "Changes to This Policy",
    text: <p>We may revise this policy to reflect changes in our practices, services or legal obligations. We will publish revisions on this page and update the date above. Where applicable law requires additional notice, we will provide it.</p>,
  },
  {
    id: "privacy-contact",
    title: "Contact Information",
    text: <p>Questions regarding this policy or the processing of personal information may be directed to ÄGAPĒ Music, New York, NY, at {contact}.</p>,
  },
];

export default function PrivacyPolicy(){
  return <article className="chapter editions privacy">
    <header>
      <h1>{sections.privacy}</h1>
      <div className="minor">Draft for review &nbsp; / &nbsp; <time dateTime="2026-12-18">18 Dec 2026</time></div>
      <nav aria-label="Privacy policy sections">
        {topics.map(({id,title},i)=><a key={id} href={"#"+id}>
          <span className="minor" aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{title}
        </a>)}
      </nav>
    </header>
    <div className="policy-copy">
      <p>This Privacy Policy describes how ÄGAPĒ Music (“we,” “us” or “our”) collects, uses, discloses and retains personal information in connection with our website, events and communications.</p>
      <p>For <a href="#photos">image removal requests</a> or to <a href="#requests">exercise your privacy rights</a>, please refer to Sections 3 and 7.</p>
      {topics.map(({id,title,text},i)=><section key={id} id={id}>
        <h2 className="minor">{i+1}. {title}</h2>
        {text}
      </section>)}
      <a href="#top" className="detail-link">Back to top</a>
    </div>
  </article>;
}
