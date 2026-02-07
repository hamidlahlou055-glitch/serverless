
import React from 'react';
import { Sparkles, Heart, Star, Smile, Zap, Eye, Music, Moon, Target, Sun, User, MessageCircle, Shield, Award, Gift } from 'lucide-react';
import { QuizResult } from './types';

export const QUIZ_RESULTS: QuizResult[] = [
  { title: "سر جاذبيتك هو: ابتسامتك ساحرة!", description: "تجعل المكان كله مشرقاً بجمال روحك وعفويتك الصادقة.", icon: 'Smile' },
  { title: "سر جاذبيتك هو: حضورك لا ينسى!", description: "تترك أثراً طيباً في نفوس كل من تقابلهم بمجرد دخولك للمكان.", icon: 'Star' },
  { title: "سر جاذبيتك هو: روحك المرحة!", description: "خفة ظلك تجعل الجميع يرغب في البقاء بجانبك والاستمتاع بحديثك.", icon: 'Sparkles' },
  { title: "سر جاذبيتك هو: طيبة قلبك!", description: "نقاء داخلك يظهر بوضوح في تصرفاتك الراقية وتعاطفك مع الآخرين.", icon: 'Heart' },
  { title: "سر جاذبيتك هو: ذكاؤك الحاد!", description: "طريقتك في التفكير والتحليل تجذب العقول قبل القلوب دائماً.", icon: 'Zap' },
  { title: "سر جاذبيتك هو: هدوؤك الواثق!", description: "تمتلك سحراً غامضاً ورزانة تجعل الجميع يتساءل عن سر تميزك.", icon: 'Moon' },
  { title: "سر جاذبيتك هو: أناقتك الفريدة!", description: "تختار دائماً ما يناسبك بلمسة فنية مبهرة تعكس ذوقك الرفيع.", icon: 'User' },
  { title: "سر جاذبيتك هو: عينيك اللامعتين!", description: "لغة عينيك تتحدث بصدق وتأسر من ينظر إليهما بعمق وشفافية.", icon: 'Eye' },
  { title: "سر جاذبيتك هو: طموحك الملهم!", description: "طاقتك الإيجابية وسعيك للنجاح يلهم كل من حولك لتقديم الأفضل.", icon: 'Target' },
  { title: "سر جاذبيتك هو: صوتك المريح!", description: "نبرة صوتك تمنح الراحة والسكينة لكل المستمعين وتجذبهم إليك.", icon: 'Music' },
  { title: "سر جاذبيتك هو: عفويتك الرائعة!", description: "تتصرف بطبيعتك دون تكلف، وهذا هو قمة الجمال والجاذبية فيك.", icon: 'Sun' },
  { title: "سر جاذبيتك هو: اهتمامك بالتفاصيل!", description: "تلاحظ ما لا يلاحظه الآخرون، وهذا الاهتمام يجعلك شخصاً استثنائياً.", icon: 'Award' },
  { title: "سر جاذبيتك هو: حكمتك في الحديث!", description: "تختار كلماتك بعناية فائقة وتأسر القلوب بمنطقك وقوة حجتك.", icon: 'MessageCircle' },
  { title: "سر جاذبيتك هو: شجاعتك وجرأتك!", description: "لا تخشى أن تكون نفسك وتعبر عن رأيك، وهذا ما يجعلك مبهراً.", icon: 'Shield' },
  { title: "سر جاذبيتك هو: كرمك اللا محدود!", description: "عطاؤك المستمر وحبك للمساعدة يجعل الجميع يقدرون وجودك.", icon: 'Gift' }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Smile: <Smile className="w-12 h-12 text-yellow-500" />,
  Star: <Star className="w-12 h-12 text-yellow-400" />,
  Sparkles: <Sparkles className="w-12 h-12 text-purple-500" />,
  Heart: <Heart className="w-12 h-12 text-red-500" />,
  Zap: <Zap className="w-12 h-12 text-blue-500" />,
  Moon: <Moon className="w-12 h-12 text-indigo-500" />,
  User: <User className="w-12 h-12 text-emerald-500" />,
  Eye: <Eye className="w-12 h-12 text-teal-500" />,
  Target: <Target className="w-12 h-12 text-orange-500" />,
  Music: <Music className="w-12 h-12 text-pink-500" />,
  Sun: <Sun className="w-12 h-12 text-amber-500" />,
  Award: <Award className="w-12 h-12 text-cyan-500" />,
  MessageCircle: <MessageCircle className="w-12 h-12 text-indigo-600" />,
  Shield: <Shield className="w-12 h-12 text-slate-600" />,
  Gift: <Gift className="w-12 h-12 text-rose-500" />
};
