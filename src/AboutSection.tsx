const questions = [
  {
    title: 'How does SpecWise decide?',
    answer:
      'It compares your PC details with the requirements published for each program. It does not run or test the program.',
  },
  {
    title: 'What do the results mean?',
    answer:
      'Meets: your figure is at least what is needed. Does not meet: it is lower. Unable to determine: SpecWise cannot tell reliably.',
  },
  {
    title: 'Why can it not check my processor or graphics card?',
    answer:
      'A name alone is not enough to compare them fairly, so SpecWise does not guess. Check these against the official page.',
  },
  {
    title: 'Does meeting the minimum mean it will run well?',
    answer:
      'No. Minimum requirements do not guarantee good performance. Storage space is also not checked.',
  },
  {
    title: 'Where do my details go?',
    answer:
      'Reports are read in your browser and saved profiles stay there. The feedback link opens a Google Form, and what you send there goes to the developer.',
  },
]

export default function AboutSection() {
  return (
    <section className="mt-6 rounded-lg bg-panel p-5">
      <h2 className="text-xl font-semibold">About SpecWise</h2>
      {questions.map((item) => (
        <details key={item.title} className="mt-3">
          <summary className="cursor-pointer text-copper">{item.title}</summary>
          <p className="mt-2 text-muted">{item.answer}</p>
        </details>
      ))}
      <p className="mt-4 text-sm text-muted">
        Requirements can change. Each program shows when its figures were checked.
      </p>
    </section>
  )
}