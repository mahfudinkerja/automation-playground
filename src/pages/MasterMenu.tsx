import React, { Suspense, lazy } from 'react';
import { useTestStatus } from '../contexts/TestStatusContext';

const Login = lazy(() => import('./Login'));
const Forms = lazy(() => import('./Forms'));
const Dynamic = lazy(() => import('./Dynamic'));
const Table = lazy(() => import('./Table'));
const Overlays = lazy(() => import('./Overlays'));
const DragAndDrop = lazy(() => import('./DragAndDrop'));
const FileUpload = lazy(() => import('./FileUpload'));
const ShadowDOMAndIframe = lazy(() => import('./ShadowDOMAndIframe'));
const HoverAndTooltip = lazy(() => import('./HoverAndTooltip'));
const Popups = lazy(() => import('./Popups'));
const Keyboard = lazy(() => import('./Keyboard'));
const InfiniteScroll = lazy(() => import('./InfiniteScroll'));
const Geolocation = lazy(() => import('./Geolocation'));
const Storage = lazy(() => import('./Storage'));
const Canvas = lazy(() => import('./Canvas'));
const Toasts = lazy(() => import('./Toasts'));
const Network = lazy(() => import('./Network'));
const Clicks = lazy(() => import('./Clicks'));
const Sliders = lazy(() => import('./Sliders'));
const Clipboard = lazy(() => import('./Clipboard'));
const Autosave = lazy(() => import('./Autosave'));
const DatePickers = lazy(() => import('./DatePickers'));
const Broken = lazy(() => import('./Broken'));
const MultiSelect = lazy(() => import('./MultiSelect'));
const Downloads = lazy(() => import('./Downloads'));
const WysiwygEditor = lazy(() => import('./WysiwygEditor'));
const Media = lazy(() => import('./Media'));
const WebSockets = lazy(() => import('./WebSockets'));
const VirtualList = lazy(() => import('./VirtualList'));
const ReactionGame = lazy(() => import('./ReactionGame'));
const Permissions = lazy(() => import('./Permissions'));
const OTP = lazy(() => import('./OTP'));
const Charts = lazy(() => import('./Charts'));
const Sortable = lazy(() => import('./Sortable'));
const A11y = lazy(() => import('./A11y'));
const Wizard = lazy(() => import('./Wizard'));
const Clock = lazy(() => import('./Clock'));
const Payment = lazy(() => import('./Payment'));
const MaskedInputs = lazy(() => import('./MaskedInputs'));
const Dialogs = lazy(() => import('./Dialogs'));
const Timeout = lazy(() => import('./Timeout'));
const Heatmap = lazy(() => import('./Heatmap'));
const NestedShadow = lazy(() => import('./NestedShadow'));
const UserMedia = lazy(() => import('./UserMedia'));
const Intersection = lazy(() => import('./Intersection'));
const ContextMenu = lazy(() => import('./ContextMenu'));
const WebWorker = lazy(() => import('./WebWorker'));
const Animations = lazy(() => import('./Animations'));
const CrossOriginIframe = lazy(() => import('./CrossOriginIframe'));
const Captcha = lazy(() => import('./Captcha'));
const StaleElements = lazy(() => import('./StaleElements'));
const MutationObserverPage = lazy(() => import('./MutationObserver'));

const componentsList = [
  { name: 'Login', component: <Login /> },
  { name: 'Forms', component: <Forms /> },
  { name: 'Dynamic', component: <Dynamic /> },
  { name: 'Table', component: <Table /> },
  { name: 'Overlays', component: <Overlays /> },
  { name: 'DragAndDrop', component: <DragAndDrop /> },
  { name: 'FileUpload', component: <FileUpload /> },
  { name: 'ShadowDOMAndIframe', component: <ShadowDOMAndIframe /> },
  { name: 'HoverAndTooltip', component: <HoverAndTooltip /> },
  { name: 'Popups', component: <Popups /> },
  { name: 'Keyboard', component: <Keyboard /> },
  { name: 'InfiniteScroll', component: <InfiniteScroll /> },
  { name: 'Geolocation', component: <Geolocation /> },
  { name: 'Storage', component: <Storage /> },
  { name: 'Canvas', component: <Canvas /> },
  { name: 'Toasts', component: <Toasts /> },
  { name: 'Network', component: <Network /> },
  { name: 'Clicks', component: <Clicks /> },
  { name: 'Sliders', component: <Sliders /> },
  { name: 'Clipboard', component: <Clipboard /> },
  { name: 'Autosave', component: <Autosave /> },
  { name: 'DatePickers', component: <DatePickers /> },
  { name: 'Broken', component: <Broken /> },
  { name: 'MultiSelect', component: <MultiSelect /> },
  { name: 'Downloads', component: <Downloads /> },
  { name: 'WysiwygEditor', component: <WysiwygEditor /> },
  { name: 'Media', component: <Media /> },
  { name: 'WebSockets', component: <WebSockets /> },
  { name: 'VirtualList', component: <VirtualList /> },
  { name: 'ReactionGame', component: <ReactionGame /> },
  { name: 'Permissions', component: <Permissions /> },
  { name: 'OTP', component: <OTP /> },
  { name: 'Charts', component: <Charts /> },
  { name: 'Sortable', component: <Sortable /> },
  { name: 'A11y', component: <A11y /> },
  { name: 'Wizard', component: <Wizard /> },
  { name: 'Clock', component: <Clock /> },
  { name: 'Payment', component: <Payment /> },
  { name: 'MaskedInputs', component: <MaskedInputs /> },
  { name: 'Dialogs', component: <Dialogs /> },
  { name: 'Timeout', component: <Timeout /> },
  { name: 'Heatmap', component: <Heatmap /> },
  { name: 'NestedShadow', component: <NestedShadow /> },
  { name: 'UserMedia', component: <UserMedia /> },
  { name: 'Intersection', component: <Intersection /> },
  { name: 'ContextMenu', component: <ContextMenu /> },
  { name: 'WebWorker', component: <WebWorker /> },
  { name: 'Animations', component: <Animations /> },
  { name: 'CrossOriginIframe', component: <CrossOriginIframe /> },
  { name: 'Captcha', component: <Captcha /> },
  { name: 'StaleElements', component: <StaleElements /> },
  { name: 'MutationObserverPage', component: <MutationObserverPage /> }
];

export default function MasterMenu() {
  const { toggleStatus, statusMap } = useTestStatus();

  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-24">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-indigo-200 bg-indigo-50 leading-relaxed">
        <h2 className="text-3xl font-black mb-4 text-indigo-900" data-testid="master-title">Monolithic Master Test Page</h2>
        <p className="text-indigo-800 font-medium">
          Welcome to the Master Menu! All 50+ scenarios are rendered vertically below on this single page. 
          You can write a single, massive E2E script that scrolls down and systematically automates every scenario without ever navigating to a different URL.
        </p>
      </div>

      <div className="space-y-20">
        {componentsList.map((item, index) => {
           // We derive a generic path id based on the component name (e.g. LoginForm -> loginform)
           // But since check status relies on exact paths, we just provide the visual container here.
           return (
             <div key={item.name} className="relative border-2 border-slate-200 rounded-2xl p-8 bg-slate-50 overflow-hidden" data-testid={`master-section-${item.name.toLowerCase()}`}>
               <div className="absolute top-0 right-0 bg-slate-800 text-white px-4 py-1 rounded-bl-xl text-xs font-bold tracking-widest uppercase">
                  Scenario {index + 1} : {item.name}
               </div>
               
               <Suspense fallback={<div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-4 py-1"><div className="h-4 bg-slate-300 rounded w-3/4"></div></div></div>}>
                 <div className="mt-4 pointer-events-auto">
                   {item.component}
                 </div>
               </Suspense>
             </div>
           );
        })}
      </div>
    </div>
  );
}
