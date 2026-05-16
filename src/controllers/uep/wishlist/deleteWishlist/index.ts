import { Request, Response } from 'express';
import { createSuccessResponse } from '@tamm/response';
import { handleUEPRequestError } from 'services/errorHandling';
import uepRequest from 'services/uepRequest';
import config from 'config/environment/service';

export default async function deleteWishlist(req: Request, res: Response) {
  try {
    const { id } = req.params;
    if (!id) {
      return handleUEPRequestError({ status: 400, message: 'Missing required path parameter: id' }, req, res);
    }
    const apiResponse = await uepRequest({
      endpoint: `${config.uep.v1.wishlist.deleteWishlist}?request=${id}`,
      method: 'DELETE',
      req: req,
    });
    return createSuccessResponse(res, 200, apiResponse);
  } catch (err) {
    return handleUEPRequestError(err, req, res);
  }
}
