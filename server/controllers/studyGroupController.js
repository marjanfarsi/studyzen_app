const StudyGroup = require('../models/StudyGroup');

// Get all study groups
exports.getAllGroups = async (req, res) => {
  try {
    const groups = await StudyGroup.find({ active: true }).sort({ createdAt: -1 });
    res.json({ groups });
  } catch (error) {
    console.error('Study groups fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch study groups' });
  }
};

// Get a single study group
exports.getGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ error: 'Study group not found' });
    }
    res.json({ group });
  } catch (error) {
    console.error('Study group fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch study group' });
  }
};

// Create a new study group
exports.createGroup = async (req, res) => {
  try {
    const group = new StudyGroup(req.body);
    await group.save();
    res.status(201).json({ group });
  } catch (error) {
    console.error('Study group creation error:', error);
    res.status(500).json({ error: 'Failed to create study group' });
  }
};

// Update a study group
exports.updateGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!group) {
      return res.status(404).json({ error: 'Study group not found' });
    }
    res.json({ group });
  } catch (error) {
    console.error('Study group update error:', error);
    res.status(500).json({ error: 'Failed to update study group' });
  }
};

// Delete a study group
exports.deleteGroup = async (req, res) => {
  try {
    const group = await StudyGroup.findByIdAndUpdate(
      req.params.id,
      { active: false },
      { new: true }
    );
    if (!group) {
      return res.status(404).json({ error: 'Study group not found' });
    }
    res.json({ message: 'Study group deleted successfully' });
  } catch (error) {
    console.error('Study group deletion error:', error);
    res.status(500).json({ error: 'Failed to delete study group' });
  }
};

// Join a study group
exports.joinGroup = async (req, res) => {
  try {
    const { name, email } = req.body;
    const group = await StudyGroup.findById(req.params.id);
    
    if (!group) {
      return res.status(404).json({ error: 'Study group not found' });
    }
    
    // Check if already a member
    const existingMember = group.members.find(m => m.email === email);
    if (existingMember) {
      return res.status(400).json({ error: 'Already a member of this group' });
    }
    
    group.members.push({ name, email, role: 'member' });
    await group.save();
    
    res.json({ group });
  } catch (error) {
    console.error('Join group error:', error);
    res.status(500).json({ error: 'Failed to join study group' });
  }
};