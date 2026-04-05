interface BlogIdPageProps {
  params: Promise<{blogId: string;}>;
}

const BlogIdPage = async({ params }: BlogIdPageProps) => {
    const {blogId} = await params;
  return (
    <div>
      <h1>This is blog Id Page</h1>
      <p>{blogId}</p>
    </div>
  );
};

export default BlogIdPage;