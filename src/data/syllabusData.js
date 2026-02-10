const syllabusData = {
  id: "root",
  name: "My Syllabus", //this is the container
  isFolder: true,
  items: [
    {
      id: "1",
      name: "React.js", //subject 1
      isFolder: true,
      items: [
        {
          id: "2",
          name: "Hooks", //topic inside subject
          isFolder: true,
          items: []
        }
      ]
    }
  ]
};

export default syllabusData;