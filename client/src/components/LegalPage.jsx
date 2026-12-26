import Seo from './Seo'

export default function LegalPage({ title, description, children }) {
  return (
    <>
      <Seo title={title} description={description} />
      <section className="py-20 container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-10">{title}</h1>
        <div className="p-6 md:p-8 section-card text-gray-300 space-y-5 leading-relaxed">{children}</div>
      </section>
    </>
  )
}
