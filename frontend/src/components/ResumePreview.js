function ResumePreview({ content }) {
  return (
    <div className="resume-preview p-4">
      {content || "Your resume preview appears here as you draft or upload content."}
    </div>
  );
}

export default ResumePreview;
