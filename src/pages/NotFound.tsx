import { motion } from 'framer-motion'
import { Button } from '../components'
import { useSEO } from '../hooks'
import { staggerContainer, staggerItem } from '../utils/motion'

export default function NotFound() {
  useSEO({ title: 'Page Not Found', path: '/404' })

  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pt-24">
      <div className="container-x">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          <motion.p variants={staggerItem} className="eyebrow mb-5">
            Error 404
          </motion.p>
          <motion.h1 variants={staggerItem} className="font-serif text-5xl leading-tight md:text-7xl">
            This space is
            <br />
            still being designed
          </motion.h1>
          <motion.p variants={staggerItem} className="mt-7 text-lg leading-relaxed text-graphite">
            The page you’re looking for doesn’t exist or may have moved. Let’s get you back
            to somewhere beautiful.
          </motion.p>
          <motion.div variants={staggerItem} className="mt-10 flex flex-wrap gap-4">
            <Button to="/" withArrow>
              Back to Home
            </Button>
            <Button to="/projects" variant="outline">
              View Projects
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
