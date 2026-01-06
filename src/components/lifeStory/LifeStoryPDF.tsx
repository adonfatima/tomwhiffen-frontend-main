// import React from "react";

// function LifeStoryPDF() {
//   return <div>LifeStoryPDF</div>;
// }

// export default LifeStoryPDF;

import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

interface Memory {
  question: string;
  response: string;
  photos?: string[];
  category?: string;
}

interface Props {
  category: string;
  memories: Memory[];
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#FAFAF8",
    fontFamily: "Helvetica",
  },
  header: {
    textAlign: "center",
    fontSize: 24,
    color: "#205E72",
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    color: "#284F5C",
    marginBottom: 10,
  },
  question: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  response: {
    fontSize: 12,
    lineHeight: 1.6,
    color: "#333",
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 8,
    marginBottom: 10,
    objectFit: "cover",
  },
});

const LifeStoryPDF: React.FC<Props> = ({ category, memories }) => (
  <Document>
    {/* Cover Page */}
    <Page size="A4" style={styles.page}>
      <View>
        <Text style={styles.header}>{category} Memories</Text>
        <Text>Chapters: {memories.length}</Text>
        <Text>Generated from Life Story App</Text>
      </View>
    </Page>

    {/* Each Chapter */}
    {memories.map((memory, index) => (
      <Page key={index} size="A4" style={styles.page}>
        <Text style={styles.title}>Chapter {index + 1}</Text>
        <Text style={styles.question}>{memory.question}</Text>
        <Text style={styles.response}>
          {memory.response || "No response available."}
        </Text>

        {memory.photos && memory.photos.length > 0 && (
          <Image src={memory.photos[0]} style={styles.image} />
        )}
      </Page>
    ))}
  </Document>
);

export default LifeStoryPDF;
