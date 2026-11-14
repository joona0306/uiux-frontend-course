// ===== Step 4b. window.gtag 전역 타입 선언 =====
// export {} 가 있어야 이 파일이 "모듈"이 되고, 모듈 안에서만 declare global 을 쓸 수 있어요.
export {};

declare global {
  interface Window {
    // gtag 는 GoogleAnalytics 컴포넌트가 브라우저에서 만들어 줘요. 아직 없을 수도 있어서 ? (선택)
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, string | number | boolean>,
    ) => void;
  }
}
