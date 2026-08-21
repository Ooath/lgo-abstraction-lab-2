/**
 * IdeaAPI - Data Access & CRUD Service Layer
 * 
 * Communicates with the Express backend REST API running at http://localhost:3000
 */

const API_BASE_URL = 'http://localhost:3000/ideas';

// The API interface used by the UI layer
const IdeaAPI = {
  /**
   * Fetch all ideas from backend
   * @returns {Promise<Array>} List of ideas
   */
  async getAll() {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`Failed to fetch ideas: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('IdeaAPI.getAll error:', error);
      return [];
    }
  },

  /**
   * Fetch a single idea by ID
   * @param {string} id
   * @returns {Promise<Object|null>}
   */
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`);
      if (response.status === 404) {
        return null;
      }
      if (!response.ok) {
        throw new Error(`Failed to fetch idea ${id}: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`IdeaAPI.getById(${id}) error:`, error);
      return null;
    }
  },

  /**
   * Create a new idea
   * @param {Object} ideaData - { title, status, description }
   * @returns {Promise<Object>} Created idea object
   */
  async create(ideaData) {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(ideaData)
      });
      if (!response.ok) {
        throw new Error(`Failed to create idea: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('IdeaAPI.create error:', error);
      throw error;
    }
  },

  /**
   * Update an existing idea
   * @param {string} id - Idea ID
   * @param {Object} updateData - { title, status, description }
   * @returns {Promise<Object|null>} Updated idea object
   */
  async update(id, updateData) {
    try {
      const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      });
      if (response.status === 404) {
        return null;
      }
      if (!response.ok) {
        throw new Error(`Failed to update idea ${id}: ${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`IdeaAPI.update(${id}) error:`, error);
      throw error;
    }
  },

  /**
   * Delete an idea by ID
   * @param {string} id - Idea ID
   * @returns {Promise<boolean>} True if deleted
   */
  async delete(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      if (!response.ok && response.status !== 404) {
        throw new Error(`Failed to delete idea ${id}: ${response.status} ${response.statusText}`);
      }
      return response.ok;
    } catch (error) {
      console.error(`IdeaAPI.delete(${id}) error:`, error);
      throw error;
    }
  }
};
