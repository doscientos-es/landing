import LocalizedForm from './LocalizedForm'
import text from '~/shared/i18n/es/form'
import { spanish } from '~/shared/i18n/routes'
export default function ContactForm(props:{stayOnPage?:boolean}){
return <LocalizedForm {...props} text={text} language={spanish.lead} thanks={spanish.routes.thanks}/>
}
