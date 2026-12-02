import IconBar from '@/components/molecules/IconBar';

const PostPage = () => {
  return (
    <div className="flex w-full flex-col items-center py-16 md:h-[100dvh] md:overflow-hidden">
      <div className="flex w-full flex-col gap-4 p-4 md:min-h-0 md:items-center md:p-0 md:pt-4">
        <h1 className="w-full max-w-[700px] text-4xl">
          Seth Grief-Albert
          <p className="inline font-light text-u-300">
            – About
          </p>
        </h1>
        <p className="w-full max-w-[700px] font-light">
          I am a final-year undergraduate at Queen's University studying Applied Mathematics & Computer Engineering. I am interested in using machine intelligence to understand human behaviour at scale. Most recently, I was a visiting Research Assistant at UofT's <a href="https://csslab.cs.toronto.edu/" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Computational Social Science Lab</a> advised by Professor <a href="https://www.cs.toronto.edu/~ashton/" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Ashton Anderson</a>. I've also worked as an ML Engineer at <a href="https://rosalindcap.com/" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Rosalind Advisors</a>, a hedge fund based in Toronto, where I built a biotechnology world model. In the summer of 2024, I worked on multimodal LLMs for human understanding at the <a href="https://www.aiimlab.com/" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Aiim Lab</a> under the supervision of Dr. <a href="https://pritamsarkar.com/" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Pritam Sarkar</a> and Professor <a href="https://smithengineering.queensu.ca/directory/faculty/ali-etemad" target="_blank" rel="noopener noreferrer" className="font-bold hover:opacity-70">Ali Etemad</a>. Outside of research, I love to travel: in 2026 I backpacked solo through Colombia, Peru, and Chile!
        </p>
        <IconBar className="!mb-1" />
        <figure className="w-full max-w-[700px] md:flex md:min-h-0 md:flex-col">
          <img src="/bell.jpg" alt="A man looking out a large window at Bell Telephone Laboratories, 1942" width={1181} height={860} className="w-full md:min-h-0 md:object-contain md:object-center" />
          <figcaption className="text-sm text-gray-500 mt-3 md:text-center">
            Bell Telephone Laboratories | May 1942
          </figcaption>
          <div className="p-2"></div>
        </figure>
      </div>
    </div>
  );
};

export default PostPage;