import { motion } from "motion/react";
import svgPaths from "../../imports/MySubscription1440/svg-qcmh3suxba";

/* Authorization modal — rendered faithfully from the Figma import (MySubscription1440).
 * Appears as an overlay with a blurred backdrop over the dashboard. Clicking any
 * sign-in button calls onAuthorized to advance to the next screen. */

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end relative shrink-0 w-full" data-name="Navigation">
      <button
        type="button"
        onClick={onClick}
        className="overflow-clip relative shrink-0 size-[24px]"
        aria-label="Закрыть"
        data-name="Close button"
      >
        <div className="absolute inset-[20.83%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d={svgPaths.p2404b080} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </button>
    </div>
  );
}

function TextContainer() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-center w-full" data-name="Text Container">
      <p className="font-['Oceanic_Grotesk:Medium',sans-serif] leading-[48px] relative shrink-0 text-[#232323] text-[40px] w-full whitespace-pre-wrap">
        {`Зарегистрируйся `}
        <br aria-hidden />
        или войди
      </p>
      <p className="font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] relative shrink-0 text-[#626669] text-[16px] w-full">
        Тебе откроется мир прогрессивной и интересной учёбы
      </p>
    </div>
  );
}

function SocialButtons({ onAuthorized }: { onAuthorized: () => void }) {
  return (
    <div className="content-center flex flex-wrap gap-[16px] items-center justify-center relative shrink-0 w-full" data-name="Log in Buttons">
      <button
        type="button"
        onClick={onAuthorized}
        className="bg-[#fc3f1d] hover:brightness-95 transition flex-[1_0_0] h-[56px] min-w-[132px] relative rounded-[12px]"
        data-name="Social Media Button"
      >
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] p-[16px] relative size-full">
            <div className="relative shrink-0 size-[32px]" data-name="Social Color">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path clipRule="evenodd" d={svgPaths.p3fcba452} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
              </svg>
              <div className="absolute inset-[20.05%_32.51%_19.95%_27.61%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.7632 19.2">
                  <path d={svgPaths.p19b5f000} fill="var(--fill-0, #FC3F1D)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Yandex</p>
          </div>
        </div>
      </button>
      <button
        type="button"
        onClick={onAuthorized}
        className="bg-[#07f] hover:brightness-95 transition flex-[1_0_0] h-[56px] min-w-[132px] relative rounded-[12px]"
        data-name="Social Media Button"
      >
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[12px] items-center justify-center min-w-[inherit] p-[16px] relative size-full">
            <div className="relative shrink-0 size-[32px]" data-name="Social Color">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <path d={svgPaths.p1d5c80f0} fill="var(--fill-0, white)" id="Background" />
              </svg>
              <div className="absolute inset-[30.42%_16.42%_27.96%_16.88%]" data-name="Foreground">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.3467 13.32">
                  <path d={svgPaths.p2ec419c0} fill="var(--fill-0, #0077FF)" id="Foreground" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">VK</p>
          </div>
        </div>
      </button>
    </div>
  );
}

function SeparatorName() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Separator Name">
      <div className="flex-[1_0_0] h-px bg-[#e4ebef] min-w-px" />
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
        <p className="[word-break:break-word] font-['Oceanic_Grotesk:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#7a7f82] text-[16px] whitespace-nowrap">Другие способы входа</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="up-chevron">
          <div className="absolute bottom-[35.79%] left-1/4 right-1/4 top-[33.33%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.41">
              <path d={svgPaths.p1aa8c970} fill="var(--fill-0, #7A7F82)" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-px bg-[#e4ebef] min-w-px" />
    </div>
  );
}

function AltButtons({ onAuthorized }: { onAuthorized: () => void }) {
  return (
    <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full" data-name="RegistrationItemBlockSteps">
      <button
        type="button"
        onClick={onAuthorized}
        className="bg-white hover:bg-[#f2f6f8] transition flex-[1_0_0] h-[56px] min-w-[160px] relative rounded-[12px]"
        data-name="Button"
      >
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] p-[16px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="mailbox-open">
              <div className="absolute inset-[16.67%_4.17%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 16">
                  <path d={svgPaths.p2fdf8e00} fill="var(--fill-0, #232323)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] text-center whitespace-nowrap">Через почту</p>
          </div>
        </div>
      </button>
      <button
        type="button"
        onClick={onAuthorized}
        className="bg-white hover:bg-[#f2f6f8] transition flex-[1_0_0] h-[56px] min-w-[160px] relative rounded-[12px]"
        data-name="Button"
      >
        <div aria-hidden className="absolute border border-[#e4ebef] border-solid inset-0 pointer-events-none rounded-[12px]" />
        <div className="flex flex-row items-center justify-center min-w-[inherit] size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-center min-w-[inherit] p-[16px] relative size-full">
            <div className="overflow-clip relative shrink-0 size-[24px]" data-name="phone">
              <div className="absolute inset-[12.5%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                  <path d={svgPaths.p23e2ae00} fill="var(--fill-0, #232323)" id="Vector" />
                </svg>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Oceanic_Grotesk:Medium',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#232323] text-[16px] text-center whitespace-nowrap">По номеру телефона</p>
          </div>
        </div>
      </button>
    </div>
  );
}

export function AuthModal({ onClose, onAuthorized }: { onClose: () => void; onAuthorized: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[16px]" data-name="Auth Overlay">
      {/* Blurred backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="absolute inset-0 backdrop-blur-[16px] bg-[rgba(35,35,35,0.32)]"
        data-name="BG"
        onClick={onClose}
      />
      {/* Popup */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative content-stretch flex flex-col items-start w-full max-w-[600px]"
        data-name="Sign In Popup"
      >
        <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0 w-full" data-name="ModalWrapper">
          <CloseButton onClick={onClose} />
          <div className="bg-white relative rounded-[32px] shrink-0 w-full" data-name="Dialog">
            <div className="content-stretch flex flex-col items-center justify-center p-[32px] relative size-full">
              <div className="content-stretch flex flex-col gap-[24px] items-center relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
                    <TextContainer />
                    <div className="content-stretch flex flex-col gap-[24px] items-start pt-[8px] relative shrink-0 w-full">
                      <SocialButtons onAuthorized={onAuthorized} />
                      <SeparatorName />
                      <AltButtons onAuthorized={onAuthorized} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
