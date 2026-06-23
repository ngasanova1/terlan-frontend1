import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import styles from "./ContactBlock.module.css";
import { ReactSVG } from "react-svg";
import instagramIcon from "@/assets/icons/instagram.svg";
import whatsappIcon from "@/assets/icons/whatsapp.svg";
import Section from "@/components/layout/Section/Section";

const MAP_CENTER = { lat: 55.7065, lng: 37.615 };
const MAP_ZOOM = 15;

const MAP_CONTAINER_STYLE = { width: "100%", height: "100%" };

export default function ContactBlock() {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "",
  });

  return (
    <Section title="Contact">
      <div className={styles.grid}>
        <div className={styles.card}>
          <span className={styles.label}>Phone</span>
          <span className={`${styles.value} ${styles.valueLarge}`}>
            +7 (499) 350-66-04
          </span>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Socials</span>
          <div className={styles.socialsWrapper}>
            <a href="#" className={styles.socialIcon} aria-label="Instagram">
              <ReactSVG src={instagramIcon} />
            </a>
            <a href="#" className={styles.socialIcon} aria-label="WhatsApp">
              <ReactSVG src={whatsappIcon} />
            </a>
          </div>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Address</span>
          <span className={`${styles.value} ${styles.valueLarge}`}>
            Dubininskaya Ulitsa, 96, Moscow, Russia, 115093
          </span>
        </div>

        <div className={styles.card}>
          <span className={styles.label}>Working Hours</span>
          <span className={styles.value}>24 hours a day</span>
        </div>
      </div>

      <div className={styles.mapWrapper}>
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={MAP_CONTAINER_STYLE}
            center={MAP_CENTER}
            zoom={MAP_ZOOM}
            options={{
              streetViewControl: false,
              mapTypeControl: false,
            }}
          >
            <Marker position={MAP_CENTER} />
          </GoogleMap>
        ) : (
          <div className={styles.mapPlaceholder}>
            <div style={{ fontSize: "4rem" }}>📍</div>
            <p>Map Integration</p>
            <p style={{ fontSize: "0.875rem" }}>
              (Add VITE_GOOGLE_MAPS_API_KEY to .env to activate)
            </p>
          </div>
        )}
      </div>
    </Section>
  );
}
