from flask import Flask, render_template, jsonify
import json
import os

app = Flask(__name__, template_folder='templates', static_folder='static')

# Load the data
with open('data.json', 'r') as f:
    all_chunks = json.load(f)

def get_max_posts():
    """Get the user with maximum posts"""
    max_posts = 0
    chunk_with_max_post = None
    for chunk in all_chunks:
        posts = int(chunk.get("No of posts", 0))
        if max_posts < posts:
            max_posts = posts
            chunk_with_max_post = chunk
    return chunk_with_max_post

def get_max_followers():
    """Get the user with maximum followers"""
    max_followers = 0
    chunk_with_max_followers = None
    for chunk in all_chunks:
        followers = int(chunk.get("No of followers", 0))
        if max_followers < followers:
            max_followers = followers
            chunk_with_max_followers = chunk
    return chunk_with_max_followers

def get_max_following():
    """Get the user who follows the most people"""
    max_following = 0
    chunk_with_max_following = None
    for chunk in all_chunks:
        following = int(chunk.get("No of following", 0))
        if max_following < following:
            max_following = following
            chunk_with_max_following = chunk
    return chunk_with_max_following

def get_categories():
    """Get all categories and count"""
    categories = set()
    for chunk in all_chunks:
        categories.add(chunk.get('type_of_page', 'unknown'))
    return list(categories), len(categories)

@app.route('/')
def index():
    """Render the main dashboard"""
    return render_template('index.html')

@app.route('/api/analytics')
def get_analytics():
    """API endpoint for analytics"""
    categories, category_count = get_categories()
    
    analytics = {
        'total_users': len(all_chunks),
        'max_posts': get_max_posts(),
        'max_followers': get_max_followers(),
        'max_following': get_max_following(),
        'categories': categories,
        'category_count': category_count
    }
    return jsonify(analytics)

@app.route('/api/users')
def get_users():
    """API endpoint to get all users"""
    return jsonify(all_chunks)

@app.route('/api/user/<username>')
def get_user(username):
    """API endpoint to get a specific user"""
    for chunk in all_chunks:
        if chunk.get('username') == username:
            return jsonify(chunk)
    return jsonify({'error': 'User not found'}), 404

@app.route('/api/search')
def search_users():
    """API endpoint to search users"""
    from flask import request
    query = request.args.get('q', '').lower()
    
    results = [chunk for chunk in all_chunks 
               if query in chunk.get('username', '').lower() or 
               query in chunk.get('Name', '').lower()]
    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
