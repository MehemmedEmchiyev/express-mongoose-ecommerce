const generateSlug = (title) => {
    let slug = title.split(' ').map(item => item.toLowerCase()).join('-')
    return slug
}

module.exports = generateSlug