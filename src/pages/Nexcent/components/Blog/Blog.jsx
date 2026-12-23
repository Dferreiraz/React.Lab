import Blog1 from '../../assets/images/blog-safeguarding.svg'
import Blog2 from '../../assets/images/blog-responsibilities.svg'
import Blog3 from '../../assets/images/blog-triathlon.svg'

const blogPosts = [
  {
    image: Blog1,
    title: 'Criando processos de cuidado mais simples com a OneRen',
    link: '#contato',
  },
  {
    image: Blog2,
    title: 'Quais são as suas responsabilidades de proteção e como gerenciá-las?',
    link: '#contato',
  },
  {
    image: Blog3,
    title: 'Renovando o modelo de associados com a Triathlon Austrália',
    link: '#contato',
  },
]

export const Blog = () => {
  return (
    <section id="blog" className="py-20">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="max-w-[600px] mx-auto mb-10 text-center">
          <h2 className="text-[36px] mb-[10px] text-[#4D4D4D] font-semibold leading-[1.2]">
            Cuidar é o novo marketing
          </h2>
          <p>
            O blog da Nexcent é o melhor lugar para ler sobre tendências de gestão de associados e
            novidades da comunidade.
          </p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-[30px] mt-[60px] max-[768px]:grid-cols-1">
          {blogPosts.map((post, index) => (
            <div key={index} className="relative flex flex-col items-center">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[280px] object-cover rounded-xl shadow-[0_2px_4px_rgba(171,190,209,0.2)]"
              />
              <div className="bg-white w-[90%] p-6 text-center rounded-xl -mt-[60px] relative z-[2] shadow-[0_8px_16px_rgba(171,190,209,0.4)]">
                <h4 className="text-[18px] mb-4 text-[#4D4D4D] leading-[1.4] min-h-[50px] font-semibold">
                  {post.title}
                </h4>
                <a
                  href={post.link}
                  className="text-[#4CAF50] font-semibold text-sm inline-flex items-center gap-[6px] transition-all duration-300 hover:gap-[10px]"
                >
                  Ler mais <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
