class TscHeritageSection extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;

    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `
      <style>
        :host {
          display: block;
          color: #784F2F;
          font-family: Poppins, sans-serif;
          line-height: 1.55;
        }
        .section {
          padding: 52px 20px 46px;
          background:
            radial-gradient(circle at 1px 1px, rgba(120, 79, 47, .08) .7px, transparent .8px) 0 0 / 18px 18px,
            #FDF5EC;
        }
        .wrap { max-width: 1120px; margin: 0 auto; }
        .panel {
          display: grid;
          grid-template-columns: minmax(0, 1.02fr) minmax(0, 1.16fr) minmax(190px, .7fr);
          align-items: stretch;
          overflow: hidden;
          border: 1px solid #D9B18A;
          border-radius: 22px;
          background: #FBF2E6;
          box-shadow: 0 10px 28px rgba(120, 79, 47, .08);
        }
        .landscape {
          display: flex;
          min-width: 0;
          flex-direction: column;
          justify-content: center;
          gap: 12px;
          padding: 22px 18px 18px 22px;
        }
        .waterfall {
          display: block;
          width: 100%;
          aspect-ratio: 1.38 / 1;
          border: 1px solid rgba(120, 79, 47, .26);
          border-radius: 4px 24px 4px 4px;
          object-fit: cover;
          object-position: center 54%;
          filter: saturate(.76) sepia(.12) contrast(.96);
        }
        .scene-caption {
          margin: 0;
          color: #784F2F;
          font-size: 10px;
          letter-spacing: .12em;
          text-align: center;
          text-transform: uppercase;
        }
        .temple {
          display: block;
          width: 100%;
          height: auto;
          max-height: 132px;
          margin-top: 2px;
        }
        .copy {
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 34px 30px;
          border-right: 1px solid rgba(181, 113, 62, .28);
          border-left: 1px solid rgba(181, 113, 62, .28);
          text-align: center;
        }
        .eyebrow {
          margin: 0;
          color: #8A623F;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: .22em;
        }
        .ornament {
          display: block;
          width: 88px;
          height: 24px;
          margin: 17px 0 12px;
        }
        h2 {
          max-width: 390px;
          margin: 0;
          color: #784F2F;
          font: 700 clamp(28px, 3.4vw, 42px)/1.12 "Playfair Display", Georgia, serif;
          text-wrap: balance;
        }
        .statement {
          max-width: 370px;
          margin: 16px 0 0;
          color: #68503B;
          font-size: 14px;
          line-height: 1.75;
        }
        .sample-link {
          margin-top: 16px;
          color: #784F2F;
          font-size: 12px;
          font-weight: 600;
          text-underline-offset: 3px;
        }
        .culture {
          position: relative;
          display: flex;
          min-width: 0;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 25px 28px 24px 18px;
          background: linear-gradient(90deg, rgba(245, 232, 216, .12), rgba(230, 180, 100, .08));
        }
        .figures {
          display: block;
          width: min(100%, 250px);
          height: auto;
          max-height: 268px;
        }
        .craft-caption {
          margin: 4px 0 0;
          color: #784F2F;
          font: 600 11px/1.5 "Playfair Display", Georgia, serif;
          letter-spacing: .06em;
          text-align: center;
          text-transform: uppercase;
        }
        .kosa-edge {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 24px;
          background: url("Asset/kosa-weave.svg") repeat-y center top / 24px 126px;
          opacity: .7;
          pointer-events: none;
        }
        .foliage {
          display: block;
          width: 100%;
          height: auto;
          max-height: 82px;
          margin: 8px auto 0;
          opacity: .72;
        }
        a { color: inherit; text-underline-offset: 2px; }
        @media (max-width: 900px) {
          .panel { grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); }
          .copy {
            grid-column: 2;
            grid-row: 1;
            border-right: 0;
          }
          .landscape { grid-column: 1; grid-row: 1; }
          .culture {
            grid-column: 1 / -1;
            min-height: 220px;
            flex-direction: row;
            gap: 24px;
            border-top: 1px solid rgba(181, 113, 62, .28);
            padding: 14px 42px 14px 20px;
          }
          .figures { width: min(62%, 340px); max-height: 205px; }
          .craft-caption { max-width: 160px; }
          .kosa-edge { width: 20px; }
        }
        @media (max-width: 600px) {
          .section { padding: 38px 16px 30px; }
          .panel { display: flex; flex-direction: column; border-radius: 16px; }
          .landscape { padding: 14px 14px 8px; }
          .waterfall { aspect-ratio: 1.55 / 1; border-radius: 4px 18px 4px 4px; }
          .temple { max-height: 110px; }
          .copy {
            order: 2;
            padding: 27px 22px 30px;
            border: 0;
            border-top: 1px solid rgba(181, 113, 62, .28);
          }
          .eyebrow { font-size: 10px; }
          .ornament { margin: 12px 0 9px; }
          h2 { font-size: clamp(29px, 8vw, 36px); }
          .statement { margin-top: 12px; font-size: 13px; }
          .culture {
            order: 3;
            min-height: 0;
            flex-direction: column;
            gap: 4px;
            border-top: 1px solid rgba(181, 113, 62, .28);
            padding: 12px 32px 12px 12px;
          }
          .figures { width: min(70%, 230px); max-height: 205px; }
          .craft-caption { max-width: 210px; font-size: 10px; }
          .kosa-edge { width: 18px; }
          .foliage { max-height: 56px; margin-top: 4px; }
        }
      </style>
      <section class="section" aria-labelledby="heritage-title">
        <div class="wrap">
          <div class="panel">
            <div class="landscape">
              <img class="waterfall" src="Asset/chitrakote-waterfall.webp" alt="Chitrakote Falls on the Indravati River, framed by the forested Bastar landscape" loading="lazy" decoding="async">
              <p class="scene-caption">Chitrakote · Bastar</p>
              <img class="temple" src="Asset/sirpur-temple-engraving.svg" alt="Original engraved-style illustration inspired by the brick shikhara of Sirpur's Lakshmana Temple" loading="lazy" decoding="async">
            </div>
            <div class="copy">
              <p class="eyebrow">OUR ROOTS · CHHATTISGARH</p>
              <svg class="ornament" viewBox="0 0 88 24" fill="none" aria-hidden="true">
                <path d="M3 12h26m30 0h26M35 12l9-8 9 8-9 8-9-8Z" stroke="#B5713E" stroke-width="1.2"/>
                <circle cx="44" cy="12" r="2.3" fill="#E6B464" stroke="#784F2F" stroke-width=".8"/>
                <path d="M29 12c3-5 6-7 10-8m20 8c-3-5-6-7-10-8" stroke="#667A5D" stroke-width="1"/>
              </svg>
              <h2 id="heritage-title">Proudly Made in Chhattisgarh.</h2>
              <p class="statement">Rooted in Chhattisgarh. Inspired by our traditions, crafted with care, and made to bring sweetness to every celebration.</p>
              <a class="sample-link" href="#form">Free sample ke liye enquiry karein →</a>
            </div>
            <div class="culture">
              <img class="figures" src="Asset/dhokra-figures.svg" alt="Original brass-toned illustration of three Dhokra-inspired figures, including a folk musician and animal forms" loading="lazy" decoding="async">
              <p class="craft-caption">Bastar Dhokra · Bell-metal craft</p>
              <span class="kosa-edge" aria-hidden="true"></span>
            </div>
          </div>
          <img class="foliage" src="Asset/heritage-foliage.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
        </div>
      </section>
    `;
  }
}

customElements.define("tsc-heritage-section", TscHeritageSection);
