import ProductProperties from "../models/ProductProperties.js";

const getOrInitDocument = async () => {
  let document = await ProductProperties.findOne();
  if (!document) {
    document = await ProductProperties.create({ allProperties: {} });
  }
  return document;
};

export const getAllMainKeys = async (req, res) => {
  try {
    const document = await getOrInitDocument();
    const keys = Array.from(document.allProperties.keys());
    res.status(200).json(keys);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSubKeysFromMainKey = async (req, res) => {
  try {
    const { mainKey } = req.params;
    const document = await getOrInitDocument();

    if (!document.allProperties.has(mainKey)) {
      return res.status(404).json({ error: "Main property does not exist" });
    }

    const subMap = document.allProperties.get(mainKey);
    const subKeys = Array.from(subMap.keys());
    res.status(200).json(subKeys);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getSpecificValue = async (req, res) => {
  try {
    const { mainKey, subKey } = req.params;
    const document = await getOrInitDocument();

    const mainMap = document.allProperties.get(mainKey);

    if (!mainMap || !mainMap.has(subKey)) {
      return res
        .status(404)
        .json({ error: "Property or sub-property not found" });
    }

    const value = mainMap.get(subKey);
    res.status(200).json({ [subKey]: value });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createMainKey = async (req, res) => {
  try {
    const { mainKey } = req.body;
    const document = await getOrInitDocument();

    if (document.allProperties.has(mainKey)) {
      return res.status(400).json({ error: "That property already exists" });
    }

    document.allProperties.set(mainKey, new Map());

    await document.save();
    res.status(201).json({ message: `Property '${mainKey}' created.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteMainKey = async (req, res) => {
  try {
    const { mainKey } = req.body;
    const document = await getOrInitDocument();

    if (document.allProperties.has(mainKey)) {
      document.allProperties.delete(mainKey);
      await document.save();
      res.status(200).json({ message: `Property '${mainKey}' deleted.` });
    } else {
      res.status(404).json({ error: "Property not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const renameMainKey = async (req, res) => {
  try {
    const { oldKey, newKey } = req.body;
    const document = await getOrInitDocument();

    if (!document.allProperties.has(oldKey)) {
      return res
        .status(404)
        .json({ error: "The property to rename does not exist" });
    }
    if (document.allProperties.has(newKey)) {
      return res.status(400).json({ error: "The new name already exists" });
    }

    const data = document.allProperties.get(oldKey);
    document.allProperties.set(newKey, data);
    document.allProperties.delete(oldKey);

    await document.save();
    res.status(200).json({ message: `Renamed '${oldKey}' to '${newKey}'` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const renameSubKey = async (req, res) => {
  try {
    const { mainKey, oldSubKey, newSubKey } = req.body;
    const document = await getOrInitDocument();

    const mainMap = document.allProperties.get(mainKey);
    if (!mainMap || !mainMap.has(oldSubKey)) {
      return res
        .status(404)
        .json({ error: "Property or sub-property not found" });
    }

    const value = mainMap.get(oldSubKey);
    mainMap.set(newSubKey, value);
    mainMap.delete(oldSubKey);

    document.markModified("allProperties");

    await document.save();
    res.status(200).json({ message: `Sub-property renamed to '${newSubKey}'` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const setSubValue = async (req, res) => {
  try {
    const { mainKey, subKey, value } = req.body;
    const document = await getOrInitDocument();

    if (!document.allProperties.has(mainKey)) {
      return res.status(404).json({ error: "Main property does not exist" });
    }

    document.allProperties.get(mainKey).set(subKey, value);
    document.markModified("allProperties");

    await document.save();
    res
      .status(200)
      .json({ message: "Value saved/updated", data: { [subKey]: value } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteSubValue = async (req, res) => {
  try {
    const { mainKey, subKey } = req.body;
    const document = await getOrInitDocument();

    if (document.allProperties.has(mainKey)) {
      const mainMap = document.allProperties.get(mainKey);
      if (mainMap.has(subKey)) {
        mainMap.delete(subKey);
        document.markModified("allProperties");
        await document.save();
        return res
          .status(200)
          .json({ message: `Sub-property '${subKey}' deleted` });
      }
    }

    res.status(404).json({ error: "Property not found" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
