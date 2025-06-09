import React, { useState, useEffect } from "react";
import { View,Text, StyleSheet, TouchableOpacity, Modal, Pressable,} from "react-native";
import { Feather } from "@expo/vector-icons";
import {BASE_URL} from "@/src/constants";

type FilterModalProps = { visible: boolean; onClose: () => void; onApply: (tags: string[]) => void; };

export default function FilterModal({ visible, onClose, onApply }: FilterModalProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [availableTags, setAvailableTags] = useState<string[]>([]);

  useEffect(() => {
    if (visible) {
      fetch(`${BASE_URL}/tags`)
        .then((response) => response.json())
        .then((data) => {
          const tags = data.map((tag: { id: number; name: string }) => tag.name);
          setAvailableTags(tags);
        })
        .catch((error) => {
          console.error("Fout bij ophalen tags:", error);
        });
    }
  }, [visible]);


  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const resetFilters = () => {
    setSelectedTags([]);
  };

  const handleApply = () => {
    onApply(selectedTags);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={28} color="#8B0C39" />
            </TouchableOpacity>
          </View>

          <View style={styles.filterBox}>
            <View style={styles.filterHeader}>
              <Text style={styles.filterLabel}>Tags geselecteerd:</Text>
              <Pressable onPress={resetFilters}>
                <Text style={styles.resetText}>Reset</Text>
              </Pressable>
            </View>
            <View style={styles.activeFilters}>
              {selectedTags.map(tag => (
                <Text style={styles.tag} key={tag}>{tag}</Text>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Kies tags</Text>
            <View style={styles.activeFilters}>
              {availableTags.map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={[
                    styles.tag,
                    selectedTags.includes(tag) && styles.tagSelected,
                  ]}
                  onPress={() => toggleTag(tag)}
                >
                  <Text style={{ color: selectedTags.includes(tag) ? "#fff" : "#333" }}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
            <Text style={styles.applyButtonText}>Toepassen</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: "90%",
  },
  header: {
    alignItems: "flex-start",
    marginBottom: 10,
  },
  filterBox: {
    borderWidth: 1,
    borderColor: "#eee",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  filterHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  filterLabel: {
    fontWeight: "600",
    color: "#444",
  },
  resetText: {
    color: "#d3104c",
  },
  activeFilters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tag: {
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 13,
    color: "#333",
    marginRight: 6,
    marginBottom: 6,
  },
  tagSelected: {
    backgroundColor: "#d3104c",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 10,
    color: "#444",
    fontSize: 16,
  },
  applyButton: {
    backgroundColor: "#d3104c",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});