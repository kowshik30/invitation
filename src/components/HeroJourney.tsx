import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { wedding } from '../config/wedding.config'
import { asset } from '../utils/helpers'
/** All figures share one identity reference. The background has only three road branches. */
export function HeroJourney() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const landscapeY = useTransform(scrollY, [0, 1000], [0, 65])
  return (
    <motion.div
      className={`hero-art ${reduced ? 'journey-static' : ''}`}
      style={{ y: reduced ? 0 : landscapeY }}
      aria-hidden="true"
    >
      <picture>
        <source media="(max-width: 700px)" srcSet={asset(wedding.artwork.landscapeMobile)} />
        <img
          src={asset(wedding.artwork.landscape)}
          alt=""
          className="hero-landscape"
          fetchPriority="high"
        />
      </picture>
      <div className="journey-stage">
        <img className="journey-person journey-groom" src={asset(wedding.artwork.groom)} alt="" />
        <img className="journey-person journey-bride" src={asset(wedding.artwork.bride)} alt="" />
        <img className="journey-together" src={asset(wedding.artwork.couple)} alt="" />
      </div>
      <div className="hero-atmosphere" />
    </motion.div>
  )
}
