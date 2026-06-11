function ProblemImage({ image }) {
  return (
    <div
      style={{
        border: "2px solid black",
        height: "300px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      <img
        src={image}
        alt="문제 이미지"
        style={{
          maxWidth: "90%",
          maxHeight: "90%",
        }}
      />
    </div>
  );
}

export default ProblemImage;