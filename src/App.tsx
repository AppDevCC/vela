import { Navigate, Route, Routes } from "react-router-dom";
import { Atlas } from "./pages/Atlas";
import { BriefDetail } from "./pages/BriefDetail";
import { Briefs } from "./pages/Briefs";
import { Floor } from "./pages/Floor";
import { Home } from "./pages/Home";
import { NewBrief } from "./pages/NewBrief";
import { Notes } from "./pages/Notes";
import { Passes } from "./pages/Passes";
import { Relay } from "./pages/Relay";
import { Seasons } from "./pages/Seasons";
import { Shell } from "./ui";

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/floor" element={<Floor />} />
        <Route path="/seasons" element={<Seasons />} />
        <Route path="/briefs" element={<Briefs />} />
        <Route path="/briefs/new" element={<NewBrief />} />
        <Route path="/briefs/:id" element={<BriefDetail />} />
        <Route path="/passes" element={<Passes />} />
        <Route path="/atlas" element={<Atlas />} />
        <Route path="/relay" element={<Relay />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/notes/:slug" element={<Notes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
