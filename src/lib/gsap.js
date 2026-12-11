import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

if (typeof window !== 'undefined') gsap.registerPlugin(CustomEase)

export { CustomEase, gsap }
