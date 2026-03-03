import Faculty from '../models/Faculty.js';

// @desc    Get all faculty members
// @route   GET /api/faculty
// @access  Public
export const getAllFaculty = async (req, res) => {
  try {
    const { search, designation, page = 1, limit = 50 } = req.query;
    
    let query = {};
    
    // Search by name
    if (search) {
      query.faculty_name = new RegExp(search, 'i');
    }
    
    // Filter by designation
    if (designation) {
      query.faculty_designation = designation;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const faculty = await Faculty.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ faculty_name: 1 });

    const total = await Faculty.countDocuments(query);

    res.json({
      success: true,
      count: faculty.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: faculty
    });
  } catch (error) {
    console.error('Error fetching faculty:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty data',
      error: error.message
    });
  }
};

// @desc    Get single faculty by ID
// @route   GET /api/faculty/:id
// @access  Public
export const getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.json({
      success: true,
      data: faculty
    });
  } catch (error) {
    console.error('Error fetching faculty by ID:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty data',
      error: error.message
    });
  }
};

// @desc    Get faculty by name
// @route   GET /api/faculty/search/:name
// @access  Public
export const getFacultyByName = async (req, res) => {
  try {
    const faculty = await Faculty.findByName(req.params.name);

    if (!faculty || faculty.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No faculty found with that name'
      });
    }

    res.json({
      success: true,
      count: faculty.length,
      data: faculty
    });
  } catch (error) {
    console.error('Error searching faculty:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching faculty',
      error: error.message
    });
  }
};

// @desc    Get faculty timetable for specific day
// @route   GET /api/faculty/:id/timetable/:day
// @access  Public
export const getFacultyTimetableByDay = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    const dayTimetable = faculty.getTimetableForDay(req.params.day);

    if (!dayTimetable) {
      return res.status(404).json({
        success: false,
        message: `No timetable found for ${req.params.day}`
      });
    }

    res.json({
      success: true,
      data: {
        faculty_name: faculty.faculty_name,
        day: dayTimetable
      }
    });
  } catch (error) {
    console.error('Error fetching timetable:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching timetable',
      error: error.message
    });
  }
};

// @desc    Create new faculty
// @route   POST /api/faculty
// @access  Public (should be protected in production)
export const createFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Faculty created successfully',
      data: faculty
    });
  } catch (error) {
    console.error('Error creating faculty:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating faculty',
      error: error.message
    });
  }
};

// @desc    Update faculty
// @route   PUT /api/faculty/:id
// @access  Public (should be protected in production)
export const updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.json({
      success: true,
      message: 'Faculty updated successfully',
      data: faculty
    });
  } catch (error) {
    console.error('Error updating faculty:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating faculty',
      error: error.message
    });
  }
};

// @desc    Delete faculty
// @route   DELETE /api/faculty/:id
// @access  Public (should be protected in production)
export const deleteFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndDelete(req.params.id);

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found'
      });
    }

    res.json({
      success: true,
      message: 'Faculty deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting faculty:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting faculty',
      error: error.message
    });
  }
};

// @desc    Get all unique designations
// @route   GET /api/faculty/designations/all
// @access  Public
export const getAllDesignations = async (req, res) => {
  try {
    const designations = await Faculty.distinct('faculty_designation');

    res.json({
      success: true,
      count: designations.length,
      data: designations
    });
  } catch (error) {
    console.error('Error fetching designations:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching designations',
      error: error.message
    });
  }
};

// @desc    Get faculty statistics
// @route   GET /api/faculty/stats/summary
// @access  Public
export const getFacultyStats = async (req, res) => {
  try {
    const totalFaculty = await Faculty.countDocuments();
    const designations = await Faculty.distinct('faculty_designation');
    
    const designationCounts = await Faculty.aggregate([
      {
        $group: {
          _id: '$faculty_designation',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalFaculty,
        totalDesignations: designations.length,
        designationBreakdown: designationCounts
      }
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};
