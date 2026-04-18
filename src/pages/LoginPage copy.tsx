// // import { Navigate } from 'react-router-dom';
// // import { useAuthStore } from '@/stores/authStore';
// // import { ArrowDownRight, HeartHandshake, Image as ImageIcon, Music4 } from 'lucide-react';
// // import { Logo } from '@/components/common/Logo';
// // import { LoginForm } from '@/components/auth/LoginForm';

// // export function LoginPage() {
// //   const token = useAuthStore((state) => state.token);

// //   if (token) {
// //     return <Navigate to="/chat" replace />;
// //   }

// //   return (
// //     <main className="min-h-screen bg-shell px-4 py-6 md:px-8 md:py-8">
// //       <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl overflow-hidden rounded-[40px] bg-paper-wash ring-1 ring-white/70 shadow-panel lg:grid-cols-[1.08fr_0.92fr]">
// //         <section className="relative overflow-hidden px-7 py-8 md:px-10 md:py-10">
// //           <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(217,230,235,0.55),transparent_35%)]" />
// //           <div className="relative z-10 flex h-full flex-col justify-between">
// //             <div>
// //               <Logo />
// //               <div className="mt-10 max-w-2xl">
// //                 <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs tracking-[0.18em] text-slate-500 ring-1 ring-white/70">
// //                   情感支持类桌面端 Demo
// //                   <ArrowDownRight className="h-4 w-4" />
// //                 </div>
// //                 <h1 className="mt-6 text-4xl font-semibold leading-[1.25] text-ink md:text-5xl">
// //                   让文本成为陪伴主线，
// //                   <br />
// //                   让国画在合适的时候轻轻出现。
// //                 </h1>
// //                 <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
// //                   这是一个偏安静、留白充足、低压迫感的前端体验演示：先登录，再进入左右分栏聊天页；右侧持续对话，左侧固定展示当前阶段生成出的国画。
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="mt-10 grid gap-4 md:grid-cols-3">
// //               <div className="rounded-[28px] bg-white/75 p-5 ring-1 ring-white/80">
// //                 <HeartHandshake className="h-6 w-6 text-slate-500" />
// //                 <div className="mt-4 text-lg font-medium text-ink">温和对话</div>
// //                 <p className="mt-2 text-sm leading-7 text-slate-500">系统始终以文本作为主输出，保持陪伴式、不过度打扰的交流节奏。</p>
// //               </div>
// //               <div className="rounded-[28px] bg-white/75 p-5 ring-1 ring-white/80">
// //                 <ImageIcon className="h-6 w-6 text-slate-500" />
// //                 <div className="mt-4 text-lg font-medium text-ink">国画异步更新</div>
// //                 <p className="mt-2 text-sm leading-7 text-slate-500">是否出图由后端决定，文本与图片可以不同步，前端会柔和处理加载和切换。</p>
// //               </div>
// //               <div className="rounded-[28px] bg-white/75 p-5 ring-1 ring-white/80">
// //                 <Music4 className="h-6 w-6 text-slate-500" />
// //                 <div className="mt-4 text-lg font-medium text-ink">音乐位预留</div>
// //                 <p className="mt-2 text-sm leading-7 text-slate-500">当前先保留轻量占位，后续可直接扩展为背景音乐与情境音接口。</p>
// //               </div>
// //             </div>
// //           </div>
// //         </section>

// //         <section className="flex items-center justify-center px-5 py-8 md:px-8 md:py-10">
// //           <div className="w-full max-w-lg">
// //             <LoginForm />
// //           </div>
// //         </section>
// //       </div>
// //     </main>
// //   );
// // }
// // ==================================================================================
// // ==================================================================================
// // import { motion } from 'framer-motion';
// // import { HeartHandshake, ImageIcon, Music4 } from 'lucide-react';
// // import { LoginForm } from '@/components/auth/LoginForm';
// // import { Logo } from '@/components/common/Logo';

// // const featureCards = [
// //   {
// //     icon: HeartHandshake,
// //     title: '温和对话',
// //     description: '系统始终以文本为主输出，保持陪伴式、不压迫的交流节奏。',
// //   },
// //   {
// //     icon: ImageIcon,
// //     title: '国画异步更新',
// //     description: '当后端判断适合触发时，视觉内容会安静地更新到左侧展示区。',
// //   },
// //   {
// //     icon: Music4,
// //     title: '音乐位预留',
// //     description: '当前保留轻量占位，后续可扩展为背景音乐与情境音接口。',
// //   },
// // ];

// // export function LoginPage() {
// //   return (
// //     <main className="relative min-h-screen overflow-hidden bg-[#f4f1eb] px-6 py-8 md:px-10 lg:px-12">
// //       <div className="pointer-events-none absolute inset-0">
// //         <div className="absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-[#dfe7e2]/60 blur-3xl" />
// //         <div className="absolute bottom-[10%] left-[30%] h-80 w-80 rounded-full bg-[#e9e2d6]/70 blur-3xl" />
// //         <div className="absolute right-[12%] top-[18%] h-80 w-80 rounded-full bg-[#dbe5ea]/50 blur-3xl" />
// //       </div>

// //       <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1480px] overflow-hidden rounded-[36px] border border-white/60 bg-white/55 shadow-[0_20px_80px_rgba(55,65,81,0.08)] backdrop-blur-xl">
// //         <section className="flex w-[56%] flex-col justify-between border-r border-white/40 bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(241,245,244,0.72),rgba(237,233,226,0.68))] px-10 py-10 xl:px-12 xl:py-12">
// //           <div>
// //             <div className="flex items-center gap-4">
// //               <Logo />
// //               <div>
// //                 <div className="text-[15px] font-semibold tracking-[0.02em] text-slate-800">静墨陪伴</div>
// //                 <div className="mt-1 text-sm text-slate-500">天静一点，也被接住一点</div>
// //               </div>
// //             </div>

// //             <div className="mt-10 inline-flex items-center rounded-full bg-white/70 px-4 py-2 text-sm text-slate-500 ring-1 ring-white/80">
// //               情感支持桌面端 Demo
// //             </div>

// //             <motion.div
// //               initial={{ opacity: 0, y: 18 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ duration: 0.45 }}
// //               className="mt-8 max-w-[760px]"
// //             >
// //               <h1 className="max-w-[760px] text-[54px] font-semibold leading-[1.02] tracking-[-0.04em] text-slate-800 xl:text-[64px]">
// //                 让文字成为陪伴主线，
// //                 <br />
// //                 让国画在合适的时候轻轻出现。
// //               </h1>

// //               <p className="mt-8 max-w-[720px] text-lg leading-9 text-slate-600">
// //                 这是一个偏安静、留白充足、低压迫感的情绪支持演示界面。
// //                 先登录，再进入左右分栏聊天页：右侧持续对话，左侧固定展示当前阶段生成出的国画。
// //               </p>
// //             </motion.div>
// //           </div>

// //           <div className="mt-12 grid grid-cols-3 gap-5">
// //             {featureCards.map((item) => {
// //               const Icon = item.icon;
// //               return (
// //                 <div
// //                   key={item.title}
// //                   className="rounded-[28px] bg-white/68 p-6 ring-1 ring-white/75 backdrop-blur-sm shadow-[0_8px_30px_rgba(148,163,184,0.08)]"
// //                 >
// //                   <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f7f5f1] ring-1 ring-[#ece7df]">
// //                     <Icon className="h-5 w-5 text-slate-500" />
// //                   </div>
// //                   <div className="mt-5 text-[28px] font-semibold tracking-[-0.03em] text-slate-800">
// //                     {item.title}
// //                   </div>
// //                   <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </section>

// //         <section className="flex w-[44%] items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(248,245,239,0.65))] px-8 py-10 xl:px-10">
// //           <div className="w-full max-w-[560px]">
// //             <div className="rounded-[32px] border border-white/70 bg-white/72 p-8 shadow-[0_18px_60px_rgba(71,85,105,0.08)] backdrop-blur-md xl:p-10">
// //               <div className="mb-8">
// //                 <h2 className="text-3xl font-semibold tracking-[-0.03em] text-slate-800">
// //                   登录后开始陪伴式对话
// //                 </h2>
// //                 <p className="mt-4 text-base leading-8 text-slate-500">
// //                   这是一个演示版本。当前支持登录后进入左右分栏会话界面，后续可直接切换真实后端。
// //                 </p>
// //               </div>

// //               <LoginForm />

// //               <div className="mt-8 rounded-[24px] bg-[#faf7f2] px-5 py-4 text-sm leading-7 text-slate-500 ring-1 ring-[#f0ebe3]">
// //                 演示账号：demo@jingmo.app
// //                 <br />
// //                 演示密码：123456
// //               </div>

// //               <div className="mt-7 flex items-center justify-between text-sm text-slate-400">
// //                 <button type="button" className="transition hover:text-slate-600">
// //                   注册入口（占位）
// //                 </button>
// //                 <button type="button" className="transition hover:text-slate-600">
// //                   忘记密码（占位）
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </section>
// //       </div>
// //     </main>
// //   );
// // }
// // ====================================================================
// // =====================================================================

// import { motion } from 'framer-motion';
// import { HeartHandshake, ImageIcon, Music4 } from 'lucide-react';
// import { LoginForm } from '@/components/auth/LoginForm';
// import { Logo } from '@/components/common/Logo';

// const featureCards = [
//   {
//     icon: HeartHandshake,
//     title: '温和对话',
//     description: '系统始终以文本为主输出，保持陪伴式、不压迫的交流节奏。',
//   },
//   {
//     icon: ImageIcon,
//     title: '国画异步更新',
//     description: '当后端判断适合触发时，视觉内容会安静地更新到左侧展示区。',
//   },
//   {
//     icon: Music4,
//     title: '音乐位预留',
//     description: '当前保留轻量占位，后续可扩展为背景音乐与情境音接口。',
//   },
// ];

// export function LoginPage() {
//     return (
//     <main className="relative h-screen overflow-hidden bg-[#f4f1eb] p-4 md:p-6">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute left-[8%] top-[8%] h-72 w-72 rounded-full bg-[#dfe7e2]/55 blur-3xl" />
//         <div className="absolute bottom-[10%] left-[24%] h-80 w-80 rounded-full bg-[#ece2d4]/60 blur-3xl" />
//         <div className="absolute right-[12%] top-[18%] h-80 w-80 rounded-full bg-[#d9e3e8]/45 blur-3xl" />
//       </div>

//       <div className="relative mx-auto grid h-[calc(100vh-2rem)] max-w-[1600px] overflow-hidden rounded-[34px] border border-white/60 bg-white/52 shadow-[0_18px_70px_rgba(71,85,105,0.08)] backdrop-blur-xl xl:grid-cols-[56%_44%]">
//         <section className="flex h-full flex-col bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(241,245,244,0.72),rgba(237,233,226,0.68))] px-10 py-10 xl:px-12 xl:py-12">
//           <div className="flex items-center gap-4">
//             <Logo />
//             <div>
//               <div className="text-[15px] font-semibold tracking-[0.02em] text-slate-800">静墨陪伴</div>
//               <div className="mt-1 text-sm text-slate-500">天静一点，也被接住一点</div>
//             </div>
//           </div>

//           <div className="mt-8 inline-flex w-fit items-center rounded-full bg-white/70 px-4 py-2 text-sm text-slate-500 ring-1 ring-white/80">
//             情感支持桌面端 Demo
//           </div>

//           <div className="mt-8 max-w-[760px]">
//             <h1 className="text-[54px] font-semibold leading-[0.98] tracking-[-0.05em] text-slate-800 xl:text-[70px]">
//               让文字成为陪伴主线，
//               <br />
//               让国画在合适的时候轻轻出现。
//             </h1>

//             <p className="mt-7 max-w-[720px] text-lg leading-9 text-slate-600">
//               这是一个偏安静、留白充足、低压迫感的情绪支持演示界面。先登录，再进入左右分栏聊天页：
//               右侧持续对话，左侧固定展示当前阶段生成出的国画。
//             </p>

//             <div className="relative mt-8 max-w-[720px] rounded-[28px] border border-[#ebe4da] bg-white/48 px-7 py-6 backdrop-blur-sm">
//               <div className="absolute left-5 top-2 text-[54px] leading-none text-[#d8cec1]">“</div>
//               <p className="relative pl-6 text-[24px] leading-[1.8] tracking-[0.02em] text-slate-700">
//                 <span className="bg-gradient-to-r from-slate-800 via-[#5f6f7a] to-[#8d6f56] bg-clip-text text-transparent">
//                   让文字成为陪伴主线
//                 </span>
//                 <span className="mx-3 text-[#cab9a4]">·</span>
//                 <span className="text-slate-600">让国画在合适的时候轻轻出现</span>
//               </p>
//               <div className="mt-4 ml-6 h-px w-36 bg-gradient-to-r from-[#d8ccc0] to-transparent" />
//             </div>
//           </div>

//           <div className="mt-12 grid grid-cols-3 gap-5">
//             {featureCards.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <div
//                   key={item.title}
//                   className="rounded-[26px] bg-white/66 p-6 ring-1 ring-white/75 shadow-[0_8px_28px_rgba(148,163,184,0.08)]"
//                 >
//                   <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f7f5f1] ring-1 ring-[#ece7df]">
//                     <Icon className="h-5 w-5 text-slate-500" />
//                   </div>
//                   <div className="mt-5 text-[20px] font-semibold tracking-[-0.03em] text-slate-800">
//                     {item.title}
//                   </div>
//                   <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
//                 </div>
//               );
//             })}
//           </div>
//         </section>

//         <section className="flex h-full items-center justify-center bg-[linear-gradient(180deg,rgba(255,255,255,0.52),rgba(248,245,239,0.65))] px-8 py-10 xl:px-10">
//           <div className="w-full max-w-[560px]">
//             <div className="rounded-[32px] border border-white/70 bg-white/74 p-8 shadow-[0_18px_60px_rgba(71,85,105,0.08)] backdrop-blur-md xl:p-10">
//               <LoginForm />

//               <div className="mt-8 rounded-[24px] bg-[#faf7f2] px-5 py-4 text-sm leading-7 text-slate-500 ring-1 ring-[#f0ebe3]">
//                 演示账号：demo@jingmo.app
//                 <br />
//                 演示密码：123456
//               </div>

//               <div className="mt-7 flex items-center justify-between text-sm text-slate-400">
//                 <button type="button" className="transition hover:text-slate-600">
//                   注册入口（占位）
//                 </button>
//                 <button type="button" className="transition hover:text-slate-600">
//                   忘记密码（占位）
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }