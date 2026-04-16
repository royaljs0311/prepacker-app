// css modules
import FooterCSS from '../../styles/Footer.module.css'

const Footer = () => {
  return (
    <footer className={FooterCSS.footer}>
      <p>Created by Royal Huseyn</p>
      <p><a href="https://github.com/royaljs0311/prepacker-app" target="blank">About/GitHub Repo</a></p>
      
    </footer>
  );
}
 
export default Footer;