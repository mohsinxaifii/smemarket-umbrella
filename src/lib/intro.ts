/** Runs in <head>, before first paint: plays on the home page, first visit this session, when motion is allowed. */
export const INTRO_GATE = `try{var d=document.documentElement;if(/^\\/?$/.test(location.pathname)&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('smem-intro')){d.dataset.intro='play';sessionStorage.setItem('smem-intro','1')}}catch(e){}`;
