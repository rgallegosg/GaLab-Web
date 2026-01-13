import { Helmet } from "@dr.pogodin/react-helmet";
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';

import clsx from "clsx";

import ImageHeader from "../../assets/contactUs/contactSection-GaLab2.png";
import styles from "./contactUs.module.css";
import ContactForm from "../../components/contactForm/contactForm.component";

const ContactUs = () => {
  return (
    <>
      <Helmet>
        <title>GaLab Consulting | Desarrollo Web y Automatización</title>
        <meta
          name="description"
          content="Consultoría tecnológica especializada en desarrollo web, Salesforce y automatización empresarial."
        />
        <link rel="canonical" href="https://galabconsulting.com/" />
      </Helmet>
      <div className={styles.contactusMainContainer}>
        <div className={styles.contactusTitleMainContainer}>
          <div className={styles.contactusTitleImgContainer}>
            <img src={ImageHeader} alt="" />
            <h1>Contactanos</h1>
          </div>
        </div>


        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <div style={{ width: "100%" }}>
            </div>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <div style={{ width: "100%" }}>
              <form action="">
                <ContactForm></ContactForm>

              </form>
            </div>
          </Grid>
        </Grid>
        <div
          className={clsx(
            styles.gridContainer,
            styles.contactInfoAndFormMainContainer
          )}
        >
          <div
            className={clsx(styles.colLeft, styles.contactInformationContainer)}
          >
            <h2>Puedes contactarnos por medio de...</h2>
            <button>Whats App</button>
            <p>Correo Electronico</p>
            <p>Telefono</p>
          </div>
          <div className={clsx(styles.colRight, styles.formMainContainer)}>
            <div className={styles.formContainer}>
              <form action="">
                <div className={styles.inputContainer}>
                  <label htmlFor="name">Nombre
                    <input name="name" type="text" placeholder="Nombre" />
                  </label></div>
                <label htmlFor="email">E-mail</label>
                <input name="email" type="email" placeholder="Correo" />
                <label htmlFor="phone">Telefono:</label>
                <input type="tel" name="phone" placeholder="Teléfono" />
                <label htmlFor="message">Mensaje:</label>
                <textarea name="message" placeholder="Mensaje"></textarea>
              </form>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default ContactUs;
