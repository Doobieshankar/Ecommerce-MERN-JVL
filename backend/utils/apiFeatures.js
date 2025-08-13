class APIFeatures {
  constructor(query, queryStr) {
    //query is going to get the search keyword and sends it to the queryStr and pass it to the getAllProducts
    //as a request
    this.query = query;
    this.queryStr = queryStr;
  }

  search() {
    let keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword, //it is used to check the all name of products in database
            $options: "i", //this is for case insensitive to match upper / lower case
          },
        }
      : {}; //returns empty object if there is no match

    this.query.find({ ...keyword });
    return this;
  }

  filter() {
    const queryStrCopy = { ...this.queryStr };
    //before
    //console.log(queryStrCopy);
    //removing fields from query
    const removeFields = ["keyword", "limit", "page"];
    removeFields.forEach((field) => delete queryStrCopy[field]);
    //after
    //console.log(queryStrCopy);

    //we need to change this type { price: { lt: '500', gt: '1000' } } to { price: { $lt: '500', $gt: '1000' } }
    //note: lt -> < , gt -> > , gte -> >= , lte -> <=
    //so we are changing it to string and add $ symbol befor lt / gt if it is presented in the queryStrCopy
    let queryStr = JSON.stringify(queryStrCopy);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)/g, (match) => `$${match}`); //convert if gt => $gt || lt => $lt

    //console.log("returning query is "+queryStr);

    this.query.find(JSON.parse(queryStr)); //we need to convert string to json again
    //console.log("yes 44444444444444444444444444"+this.query);
    return this;
  }

  paginate(resPerPage) {
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = resPerPage * (currentPage - 1); //skip count if we are in page 3 -> skip = 2*(3-1) ... skip = 4 it will skip 4 data
    this.query.limit(resPerPage).skip(skip);
    return this;
  }
}

module.exports = APIFeatures;
