
/* eslint-disable no-unused-vars */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Main components
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import WhatsAppButton from "./components/WhatsAppButton";
import Packages from "./components/Packages";
import About from "./components/About";
import Activities from "./components/Activities";
import Communitywork from "./components/Communitywork";
import Faqs from "./components/Faqs";
import Services from "./components/Services";
import Safaris from "./components/Safaris";
import Tourafricablog from "./components/Tourafricablog";
import Destinations from "./components/Destinations";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Subscription from "./components/Subscription";

// Destination components
import Aberdare from "./destination/Aberdare";
import Diani from "./destination/Diani";
import Amboseli from "./destination/Amboseli";
import Maasaimara from "./destination/Maasaimara";
import Mountkilimanjaro from "./destination/Mountkilimanjaro";
import Ngorongoro from "./destination/Ngorongoro";
import Serengeti from "./destination/Serengeti";
import Tarangire from "./destination/Tarangire";
import Zanzibar from "./destination/Zanzibar";
import Beachholidayssafaris from "./destination/Beachholidayssafaris";
import Flyingsafaris from "./destination/Flyingsafaris";
import Honeymoonsafaris from "./destination/Honeymoonsafaris";
import Photographysafaris from "./destination/Photographysafaris";
import Tailormadesafaris from "./destination/Tailormadesafaris";
import Treckingsafaris from "./destination/Treckingsafaris";
import Wildebeestsafaris from "./destination/Wildebeestsafaris";
import Ndutucalvingitineraries from "./destination/Ndutucalvingitineraries";
import Nairobipark from "./destination/Nairobipark";
import Mountkenya from "./destination/Mountkenya";
import Hellsgate from "./destination/Hellsgate";
import Tsavowest from "./destination/Tsavowest";
import LakeNakuru from "./destination/LakeNakuru";
import Meru from "./destination/Meru";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <main>
          <Routes>

            {/* HOME */}
            <Route path="/" element={<Home />} />
            <Route
              path="/home"
              element={<Navigate to="/" replace />}
            />

            {/* MAIN PAGES */}
            <Route path="/about" element={<About />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/safaris" element={<Safaris />} />
            <Route path="/tourafricablog" element={<Tourafricablog />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/communitywork" element={<Communitywork />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />

            {/* SAFARI EXPERIENCES */}
            <Route
              path="/beachholidayssafaris"
              element={<Beachholidayssafaris />}
            />
            <Route
              path="/flyingsafaris"
              element={<Flyingsafaris />}
            />
            <Route
              path="/honeymoonsafaris"
              element={<Honeymoonsafaris />}
            />
            <Route
              path="/photographysafaris"
              element={<Photographysafaris />}
            />
            <Route
              path="/tailormadesafaris"
              element={<Tailormadesafaris />}
            />
            <Route
              path="/treckingsafaris"
              element={<Treckingsafaris />}
            />
            <Route
              path="/wildebeestsafaris"
              element={<Wildebeestsafaris />}
            />
            <Route
              path="/ndutucalvingitineraries"
              element={<Ndutucalvingitineraries />}
            />

            {/* DESTINATIONS */}
            <Route path="/aberdare" element={<Aberdare />} />
            <Route path="/amboseli" element={<Amboseli />} />
            <Route path="/diani" element={<Diani />} />
            <Route path="/maasaimara" element={<Maasaimara />} />
            <Route
              path="/mountkilimanjaro"
              element={<Mountkilimanjaro />}
            />
            <Route path="/mountkenya" element={<Mountkenya />} />
            <Route path="/ngorongoro" element={<Ngorongoro />} />
            <Route path="/serengeti" element={<Serengeti />} />
            <Route path="/tarangire" element={<Tarangire />} />
            <Route path="/zanzibar" element={<Zanzibar />} />
            <Route path="/nairobipark" element={<Nairobipark />} />
            <Route path="/hellsgate" element={<Hellsgate />} />
            <Route path="/tsavowest" element={<Tsavowest />} />
            <Route path="/lakenakuru" element={<LakeNakuru />} />
            <Route path="/meru" element={<Meru />} />

            {/* SUBSCRIPTION PAGE */}
            <Route
              path="/subscription"
              element={<Subscription />}
            />

            {/* UNKNOWN ROUTES */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        </main>

        {/* Floating WhatsApp button */}
        <WhatsAppButton />

      </div>
    </BrowserRouter>
  );
}

export default App;
