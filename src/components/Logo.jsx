import logo from '../assets/logo/aktive-softcare-logo.png'
// Official logo. The mirror reflection under the artwork is trimmed for header use; the untrimmed file is aktive-softcare-logo-full.png
export default function Logo({className='h-12 md:h-[4.5rem]'}){return <img src={logo} alt="Aktivesoftcare LLP" width="900" height="515" className={`w-auto ${className}`}/>}
