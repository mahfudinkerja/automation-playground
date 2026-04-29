import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';






















































const Home = lazy(() => import('./pages/Home'));
const MasterMenu = lazy(() => import('./pages/MasterMenu'));
const Login = lazy(() => import('./pages/Login'));
const Forms = lazy(() => import('./pages/Forms'));
const Dynamic = lazy(() => import('./pages/Dynamic'));
const Table = lazy(() => import('./pages/Table'));
const Overlays = lazy(() => import('./pages/Overlays'));
const DragAndDrop = lazy(() => import('./pages/DragAndDrop'));
const FileUpload = lazy(() => import('./pages/FileUpload'));
const ShadowDOMAndIframe = lazy(() => import('./pages/ShadowDOMAndIframe'));
const HoverAndTooltip = lazy(() => import('./pages/HoverAndTooltip'));
const Popups = lazy(() => import('./pages/Popups'));
const Keyboard = lazy(() => import('./pages/Keyboard'));
const InfiniteScroll = lazy(() => import('./pages/InfiniteScroll'));
const Geolocation = lazy(() => import('./pages/Geolocation'));
const Storage = lazy(() => import('./pages/Storage'));
const Canvas = lazy(() => import('./pages/Canvas'));
const Toasts = lazy(() => import('./pages/Toasts'));
const Network = lazy(() => import('./pages/Network'));
const Clicks = lazy(() => import('./pages/Clicks'));
const Sliders = lazy(() => import('./pages/Sliders'));
const Clipboard = lazy(() => import('./pages/Clipboard'));
const Autosave = lazy(() => import('./pages/Autosave'));
const DatePickers = lazy(() => import('./pages/DatePickers'));
const Broken = lazy(() => import('./pages/Broken'));
const MultiSelect = lazy(() => import('./pages/MultiSelect'));
const Downloads = lazy(() => import('./pages/Downloads'));
const WysiwygEditor = lazy(() => import('./pages/WysiwygEditor'));
const Media = lazy(() => import('./pages/Media'));
const WebSockets = lazy(() => import('./pages/WebSockets'));
const VirtualList = lazy(() => import('./pages/VirtualList'));
const ReactionGame = lazy(() => import('./pages/ReactionGame'));
const Permissions = lazy(() => import('./pages/Permissions'));
const OTP = lazy(() => import('./pages/OTP'));
const Charts = lazy(() => import('./pages/Charts'));
const Sortable = lazy(() => import('./pages/Sortable'));
const A11y = lazy(() => import('./pages/A11y'));
const Wizard = lazy(() => import('./pages/Wizard'));
const Clock = lazy(() => import('./pages/Clock'));
const Payment = lazy(() => import('./pages/Payment'));
const MaskedInputs = lazy(() => import('./pages/MaskedInputs'));
const Dialogs = lazy(() => import('./pages/Dialogs'));
const Timeout = lazy(() => import('./pages/Timeout'));
const Heatmap = lazy(() => import('./pages/Heatmap'));
const NestedShadow = lazy(() => import('./pages/NestedShadow'));
const UserMedia = lazy(() => import('./pages/UserMedia'));
const Intersection = lazy(() => import('./pages/Intersection'));
const ContextMenu = lazy(() => import('./pages/ContextMenu'));
const WebWorker = lazy(() => import('./pages/WebWorker'));
const Animations = lazy(() => import('./pages/Animations'));
const CrossOriginIframe = lazy(() => import('./pages/CrossOriginIframe'));
const Captcha = lazy(() => import('./pages/Captcha'));
const StaleElements = lazy(() => import('./pages/StaleElements'));
const MutationObserverPage = lazy(() => import('./pages/MutationObserver'));

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="master" element={<MasterMenu />} />
        <Route path="login" element={<Login />} />
        <Route path="forms" element={<Forms />} />
        <Route path="payment" element={<Payment />} />
        <Route path="masked-inputs" element={<MaskedInputs />} />
        <Route path="captcha" element={<Captcha />} />
        <Route path="dynamic" element={<Dynamic />} />
        <Route path="table" element={<Table />} />
        <Route path="overlays" element={<Overlays />} />
        <Route path="drag-and-drop" element={<DragAndDrop />} />
        <Route path="file-upload" element={<FileUpload />} />
        <Route path="shadow-dom" element={<ShadowDOMAndIframe />} />
        <Route path="nested-shadow" element={<NestedShadow />} />
        <Route path="cross-origin-iframe" element={<CrossOriginIframe />} />
        <Route path="hover" element={<HoverAndTooltip />} />
        <Route path="context-menu" element={<ContextMenu />} />
        <Route path="popups" element={<Popups />} />
        <Route path="dialogs" element={<Dialogs />} />
        <Route path="usermedia" element={<UserMedia />} />
        <Route path="keyboard" element={<Keyboard />} />
        <Route path="infinite-scroll" element={<InfiniteScroll />} />
        <Route path="intersection" element={<Intersection />} />
        <Route path="geolocation" element={<Geolocation />} />
        <Route path="storage" element={<Storage />} />
        <Route path="canvas" element={<Canvas />} />
        <Route path="toasts" element={<Toasts />} />
        <Route path="network" element={<Network />} />
        <Route path="timeout" element={<Timeout />} />
        <Route path="clicks" element={<Clicks />} />
        <Route path="sliders" element={<Sliders />} />
        <Route path="clipboard" element={<Clipboard />} />
        <Route path="autosave" element={<Autosave />} />
        <Route path="date-pickers" element={<DatePickers />} />
        <Route path="broken" element={<Broken />} />
        <Route path="tags" element={<MultiSelect />} />
        <Route path="downloads" element={<Downloads />} />
        <Route path="editor" element={<WysiwygEditor />} />
        <Route path="stale-elements" element={<StaleElements />} />
        <Route path="animations" element={<Animations />} />
        <Route path="media" element={<Media />} />
        <Route path="websockets" element={<WebSockets />} />
        <Route path="web-worker" element={<WebWorker />} />
        <Route path="virtual-list" element={<VirtualList />} />
        <Route path="game" element={<ReactionGame />} />
        <Route path="permissions" element={<Permissions />} />
        <Route path="otp" element={<OTP />} />
        <Route path="charts" element={<Charts />} />
        <Route path="sortable" element={<Sortable />} />
        <Route path="heatmap" element={<Heatmap />} />
        <Route path="mutation-observer" element={<MutationObserverPage />} />
        <Route path="a11y" element={<A11y />} />
        <Route path="wizard" element={<Wizard />} />
        <Route path="clock" element={<Clock />} />
      </Route>
    </Routes>
  );
}

export default App;
